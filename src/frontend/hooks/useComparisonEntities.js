import { useMemo } from 'react';
import { getProductData } from '../lib/mockProductData';

// Keywords that indicate intent or delimiters, not standalone product entities
const STOP_KEYWORDS = new Set([
  'compare',
  'vs',
  'versus',
  'v/s',
  'v.',
  'or',
  'and',
  'with',
  'to',
  'against',
  'better',
  'difference',
  'difference between',
  'which is better',
  'showdown',
  'specs',
  'review',
  'price',
]);

function cleanEntityName(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let str = raw.trim();
  // Strip leading/trailing articles and helper words
  str = str.replace(/^(the|a|an|compare|difference between|which is better)\s+/i, '').trim();
  str = str.replace(/\s+(better|specs|review|comparison|price)$/i, '').trim();
  if (STOP_KEYWORDS.has(str.toLowerCase()) || str.length < 2) {
    return '';
  }
  return str;
}

/**
 * useComparisonEntities — wraps searchData.entities + queryObject + search bar input
 * 
 * Strict Intent & Entity Rules:
 * - Empty query -> isLanding: true (Shows discovery suggestions)
 * - Query with keyword alone (e.g. "compare", "vs") -> isError: true (No fake card)
 * - Query with 1 entity (e.g. "compare Pixel 9") -> isError: true (Prompt for 2nd product)
 * - Query with 2+ entities (e.g. "iPhone 16 vs Pixel 9") -> isComparison: true (Renders real comparison)
 */
export function useComparisonEntities(props, overrideProducts = null) {
  return useMemo(() => {
    // 1. Explicit override from UI card clicks
    if (overrideProducts && Array.isArray(overrideProducts) && overrideProducts.length >= 2) {
      const products = overrideProducts.slice(0, 3).map((name, index) => ({
        ...getProductData(name),
        colorIndex: index,
      }));
      return {
        products,
        isComparison: true,
        isLanding: false,
        isError: false,
        error: null,
        singleProduct: null,
        query: overrideProducts.join(' vs '),
      };
    }

    // 2. Normalize searchData from array or object
    const rawSearchData = Array.isArray(props?.searchData)
      ? props.searchData[0] || {}
      : props?.searchData || {};

    // 3. Extract query string from searchData.query, props.query, or URL params
    let query = (rawSearchData.query || props?.query || '').trim();
    if (!query && typeof window !== 'undefined' && window.location?.search) {
      const params = new URLSearchParams(window.location.search);
      query = (params.get('q') || params.get('text') || params.get('query') || '').trim();
    }

    // Default Landing Screen when no query has been typed yet
    if (!query) {
      return {
        products: [],
        isComparison: false,
        isLanding: true,
        isError: false,
        error: null,
        singleProduct: null,
        query: '',
      };
    }

    const entities = rawSearchData.entities || [];
    const queryObject = rawSearchData.queryObject || {};

    let productNames = [];

    // Strategy A: Check structured queryObject.products
    if (queryObject.products && Array.isArray(queryObject.products) && queryObject.products.length > 0) {
      productNames = queryObject.products
        .map(cleanEntityName)
        .filter(Boolean);
    }

    // Strategy B: Check tagged entities in searchData.entities
    if (productNames.length === 0 && entities.length > 0) {
      const tagged = entities
        .filter(e => e.entityType === 'HD_COMPANY' || e.wgName === 'HD_COMPANY' || e.entityType === 'PRODUCT' || e.description === 'product')
        .map(e => cleanEntityName(e.primaryText || e.word))
        .filter(Boolean);

      if (tagged.length >= 2) {
        productNames = tagged;
      } else if (tagged.length === 1) {
        productNames = tagged;
      }
    }

    // Strategy C: Regex Pattern Splitting on raw query text
    if (productNames.length < 2 && query) {
      const cleanQuery = query.trim();

      // Check multi-entity comparison patterns
      const patterns = [
        /compare\s+(.+?)\s+(?:vs|versus|v\/s|v\.|and|with|to)\s+(.+)/i,
        /(.+?)\s+(?:vs|versus|v\/s|v\.)\s+(.+)/i,
        /which\s+(?:is\s+)?better\s+(.+?)\s+or\s+(.+)/i,
        /(.+?)\s+or\s+(.+?)(?:\s+better|\s+which|\s+difference|$)/i,
        /difference\s+between\s+(.+?)\s+and\s+(.+)/i,
        /(.+?)\s+against\s+(.+)/i,
      ];

      for (const pattern of patterns) {
        const match = cleanQuery.match(pattern);
        if (match) {
          const rawLeft = cleanEntityName(match[1]);
          const rawRight = match[2].replace(/\s+(better|comparison|specs)$/i, '').trim();

          const allItems = [rawLeft, ...rawRight.split(/\s+(?:vs|versus|v\/s)\s+/i).map(cleanEntityName)]
            .filter(Boolean);

          if (allItems.length >= 2) {
            productNames = allItems.slice(0, 3);
            break;
          } else if (allItems.length === 1) {
            productNames = allItems;
          }
        }
      }

      // Check single entity with keyword pattern (e.g. "compare Pixel 9", "iPhone 16 vs", "difference between MacBook Pro")
      if (productNames.length === 0) {
        const singlePatterns = [
          /^compare\s+(.+)$/i,
          /^(.+)\s+(?:vs|versus|v\/s)$/i,
          /^difference\s+between\s+(.+)$/i,
          /^which\s+(?:is\s+)?better\s+(.+)$/i,
        ];

        for (const sp of singlePatterns) {
          const sMatch = cleanQuery.match(sp);
          if (sMatch) {
            const single = cleanEntityName(sMatch[1]);
            if (single && !STOP_KEYWORDS.has(single.toLowerCase())) {
              productNames = [single];
              break;
            }
          }
        }
      }
    }

    // 4. Validate entity count
    // Case 1: Query has fewer than 2 entities -> Error State (No card should render)
    if (productNames.length < 2) {
      const hasSingle = productNames.length === 1;
      const errorMessage = hasSingle
        ? `Comparison requires at least two products. Found 1 product ("${productNames[0]}"). Please add another product to compare (e.g. "${productNames[0]} vs Galaxy S24").`
        : `Keyword matched, but no product entities were specified in query "${query}". Please specify at least two products to compare (e.g. "iPhone 16 vs Pixel 9").`;

      return {
        products: [],
        isComparison: false,
        isLanding: false,
        isError: true,
        error: errorMessage,
        singleProduct: hasSingle ? productNames[0] : null,
        query,
      };
    }

    // Case 2: Query has 2 or more valid entities -> Render real comparison card!
    const products = productNames.slice(0, 3).map((name, index) => ({
      ...getProductData(name),
      colorIndex: index,
    }));

    return {
      products,
      isComparison: true,
      isLanding: false,
      isError: false,
      error: null,
      singleProduct: null,
      query,
    };
  }, [props?.searchData, props?.query, overrideProducts]);
}
