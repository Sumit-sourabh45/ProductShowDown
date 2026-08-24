import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, useTheme } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseFullscreenIcon from '@mui/icons-material/CloseFullscreen';

import { useComparisonEntities } from './hooks/useComparisonEntities';
import { useAiVerdict } from './hooks/useAiVerdict';

import VerdictBanner from './components/VerdictBanner';
import ComparisonTable from './components/ComparisonTable';
import ProsConsChips from './components/ProsConsChips';
import RadarChart from './components/RadarChart';
import SidebarCard from './components/SidebarCard';
import ComparisonSuggestions from './components/ComparisonSuggestions';
import ComparisonErrorState from './components/ComparisonErrorState';

/**
 * ProductShowdown (NewComponent) — Side-by-Side Product Comparator Answer Card
 * 
 * Strict Intent & Rendering Rules:
 * 1. Default Landing -> Suggestions & Discovery View
 * 2. Keyword Alone / 1 Entity -> Error State (No fake cards rendered)
 * 3. 2+ Valid Entities -> Real Side-by-Side Comparison Card
 * 
 * 7 hyperDart SDK Hooks:
 * 1. searchData.entities: Extracted inside `useComparisonEntities`
 * 2. queryObject / searchData.query: Inspected for comparison triggers & regex NLP fallback
 * 3. UIOptions.format: Branches between 'mainline', 'sidebar', 'fullscreen'
 * 4. loadAiGeneratedResponse: Dispatches AI verdict request via `useAiVerdict`
 * 5. componentLoaded: Fired on initial data & component readiness
 * 6. switchFullScreen: Invoked when expanding from Sidebar to Mainline or collapsing back
 * 7. setWebsearchHeader: Updates search header with verified comparison provenance
 */
function NewComponent(props) {
  const { searchData, UIOptions, messageHandlers } = props;
  const format = UIOptions?.format || 'mainline';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Local state for interactive selection from suggested comparisons
  const [overrideProducts, setOverrideProducts] = useState(null);

  // 1 & 2: Extract entities and validate intent & count
  const {
    products,
    isComparison,
    isLanding,
    isError,
    error,
    singleProduct,
    query
  } = useComparisonEntities(props, overrideProducts);

  // 4: Call AI generation hook for verdict & summary (only when 2+ valid products exist)
  const { verdict, loading: verdictLoading, error: verdictError } = useAiVerdict(
    messageHandlers,
    products,
    query
  );

  // Handler when user selects a suggested showdown from the landing or error screen
  const handleSelectSuggestion = (p1, p2) => {
    setOverrideProducts([p1, p2]);
    if (messageHandlers?.searchQuery) {
      messageHandlers.searchQuery(`compare ${p1} vs ${p2}`);
    }
  };

  const handleBackToLanding = () => {
    setOverrideProducts(null);
  };

  // 5 & 7: Signal componentLoaded & setWebsearchHeader on mount / data ready
  useEffect(() => {
    if (messageHandlers?.setWebsearchHeader) {
      if (isComparison && products.length >= 2) {
        const productNames = products.map(p => p.name).join(' vs ');
        messageHandlers.setWebsearchHeader({
          primary: `Product Showdown: ${productNames}`,
          secondary: {
            text: 'Live verified specs & AI synthesis (₹ INR)'
          }
        });
      } else if (isError) {
        messageHandlers.setWebsearchHeader({
          primary: 'Product Showdown — Incomplete Query',
          secondary: {
            text: 'Specify at least 2 products to compare'
          }
        });
      } else {
        messageHandlers.setWebsearchHeader({
          primary: 'Product Showdown — Compare Products',
          secondary: {
            text: 'Select or search any side-by-side comparison'
          }
        });
      }
    }

    if (messageHandlers?.componentLoaded) {
      messageHandlers.componentLoaded();
    }
  }, [products, isComparison, isError, messageHandlers]);

  // Handler to toggle fullscreen (6. switchFullScreen SDK hook)
  const handleExpandToMainline = () => {
    if (messageHandlers?.switchFullScreen) {
      messageHandlers.switchFullScreen(true);
    }
  };

  const handleCollapseToSidebar = () => {
    if (messageHandlers?.switchFullScreen) {
      messageHandlers.switchFullScreen(false);
    }
  };

  // ==========================================
  // SIDEBAR VIEW (UIOptions.format === 'sidebar')
  // ==========================================
  if (format === 'sidebar') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 0.5 }}>
        {isError ? (
          <ComparisonErrorState
            error={error}
            query={query}
            singleProduct={singleProduct}
            onBackToLanding={handleBackToLanding}
            onSelectComparison={handleSelectSuggestion}
            isSidebar={true}
          />
        ) : isLanding || products.length < 2 ? (
          <ComparisonSuggestions
            onSelectComparison={handleSelectSuggestion}
            isSidebar={true}
          />
        ) : (
          <SidebarCard
            products={products}
            verdict={verdict}
            loading={verdictLoading}
            onExpand={handleExpandToMainline}
          />
        )}
      </Box>
    );
  }

  // ==========================================
  // MAINLINE / FULLSCREEN VIEW (Max Width 720px)
  // ==========================================

  // State 1: Error State (Keyword matched, but 0 or 1 entity specified)
  if (isError) {
    return (
      <Box sx={{ width: '100%', maxWidth: '720px', mx: 'auto', p: { xs: 1, sm: 2 }, boxSizing: 'border-box' }}>
        <ComparisonErrorState
          error={error}
          query={query}
          singleProduct={singleProduct}
          onBackToLanding={handleBackToLanding}
          onSelectComparison={handleSelectSuggestion}
          isSidebar={false}
        />
      </Box>
    );
  }

  // State 2: Default Landing Screen (No search query typed yet)
  if (isLanding || products.length < 2) {
    return (
      <Box sx={{ width: '100%', maxWidth: '720px', mx: 'auto', p: { xs: 0.5, sm: 1 }, boxSizing: 'border-box' }}>
        <ComparisonSuggestions onSelectComparison={handleSelectSuggestion} isSidebar={false} />
      </Box>
    );
  }

  // State 3: Active Valid Comparison Card (2+ valid product entities)
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: format === 'fullscreen' ? '1040px' : '720px',
        mx: 'auto',
        p: { xs: 1.5, sm: 2 },
        bgcolor: 'background.paper',
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: isDark ? '0 2px 10px rgba(0,0,0,0.35)' : '0 2px 10px rgba(0,0,0,0.03)',
        boxSizing: 'border-box',
      }}
    >
      {/* Navigation & Action Bar */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5, pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Button
          size="small"
          variant="text"
          startIcon={<ArrowBackIcon sx={{ fontSize: '0.9rem' }} />}
          onClick={handleBackToLanding}
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '0.78rem',
            color: 'text.secondary',
            py: 0.2,
            px: 0.8,
            '&:hover': { color: 'primary.main', bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'primary.50' },
          }}
        >
          All Showdowns
        </Button>

        {format === 'fullscreen' ? (
          <Button
            size="small"
            variant="outlined"
            onClick={handleCollapseToSidebar}
            startIcon={<CloseFullscreenIcon sx={{ fontSize: '0.8rem' }} />}
            sx={{ textTransform: 'none', fontSize: '0.72rem', py: 0.2 }}
          >
            Collapse View
          </Button>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.72rem' }}>
            ⚡ Side-by-Side Comparison
          </Typography>
        )}
      </Box>

      {/* Hero Visual Hierarchy: AI Verdict & Winner */}
      <VerdictBanner
        verdict={verdict}
        loading={verdictLoading}
        error={verdictError}
        products={products}
      />

      {/* Full Comparison Table: Rows = Specs/Attributes, Cols = Products */}
      <ComparisonTable products={products} />

      {/* Radar Chart: Multi-Dimensional Benchmark Index */}
      <RadarChart products={products} />

      {/* Pros & Cons Chips with check/cross icons */}
      <ProsConsChips products={products} />
    </Box>
  );
}

export default NewComponent;