import React from 'react';
import { Box, Typography, Button, Paper, Chip, useTheme } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import { SUGGESTED_COMPARISONS } from '../lib/mockProductData';

/**
 * ComparisonErrorState Component
 * 
 * Rendered when a keyword like "compare" or "vs" triggers the component,
 * but the user query does not contain at least two valid product entities.
 * (e.g. Query = "compare" alone, "vs" alone, or "compare Pixel 9" with only 1 entity).
 */
export default function ComparisonErrorState({ error, query, singleProduct, onBackToLanding, onSelectComparison, isSidebar = false }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const popularShowdowns = [
    { p1: 'iPhone 16', p2: 'Pixel 9' },
    { p1: 'MacBook Pro', p2: 'Dell XPS' },
    { p1: 'Galaxy S24 Ultra', p2: 'iPhone 16 Pro Max' },
  ];

  if (isSidebar) {
    return (
      <Box
        sx={{
          width: '100%',
          maxWidth: 380,
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: isDark ? 'rgba(239, 68, 68, 0.3)' : '#fca5a5',
          bgcolor: 'background.paper',
          p: 2,
          boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.04)',
          boxSizing: 'border-box',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: '#ef4444' }}>
          <WarningAmberIcon sx={{ fontSize: '1.25rem' }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.85rem' }}>
            Comparison Incomplete
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', mb: 1.5, lineHeight: 1.4 }}>
          {error || 'Please specify two or more products to compare.'}
        </Typography>

        <Box sx={{ mb: 1.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 0.75, fontSize: '0.7rem' }}>
            Try a popular showdown:
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            {popularShowdowns.map((item, idx) => (
              <Button
                key={idx}
                size="small"
                variant="outlined"
                onClick={() => onSelectComparison(item.p1, item.p2)}
                sx={{
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  py: 0.4,
                  borderColor: 'divider',
                  color: 'text.primary',
                  '&:hover': { borderColor: 'primary.main', bgcolor: 'primary.50' },
                }}
              >
                {item.p1} vs {item.p2}
              </Button>
            ))}
          </Box>
        </Box>

        <Button
          fullWidth
          size="small"
          variant="text"
          startIcon={<ArrowBackIcon sx={{ fontSize: '0.85rem' }} />}
          onClick={onBackToLanding}
          sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.75rem', color: 'text.secondary' }}
        >
          Back to Showdowns
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '720px',
        mx: 'auto',
        p: { xs: 2, sm: 3 },
        bgcolor: 'background.paper',
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: isDark ? 'rgba(239, 68, 68, 0.3)' : '#fecaca',
        boxShadow: isDark ? '0 2px 10px rgba(0,0,0,0.35)' : '0 2px 10px rgba(0,0,0,0.03)',
        boxSizing: 'border-box',
        textAlign: 'center',
      }}
    >
      {/* Alert Header */}
      <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: '50%', bgcolor: isDark ? 'rgba(239, 68, 68, 0.15)' : '#fee2e2', color: '#ef4444', mb: 1.5 }}>
        <WarningAmberIcon sx={{ fontSize: '1.75rem' }} />
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5, fontSize: '1.15rem' }}>
        {singleProduct ? 'Second Product Required' : 'Product Comparison Query Incomplete'}
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto', mb: 2, fontSize: '0.85rem', lineHeight: 1.5 }}>
        {error || 'The comparison intent was triggered, but at least two distinct product entities are required to generate a side-by-side comparison.'}
      </Typography>

      {/* Query provenance hint */}
      {query && (
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 2,
            py: 0.75,
            mb: 2.5,
            borderRadius: 2,
            bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'grey.100',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <SearchIcon sx={{ fontSize: '0.95rem', color: 'text.secondary' }} />
          <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600, fontSize: '0.78rem' }}>
            Current Query: <span style={{ fontWeight: 800 }}>"{query}"</span>
          </Typography>
        </Box>
      )}

      {/* Suggestion / Remediation Section */}
      <Box sx={{ pt: 2, borderTop: '1px dashed', borderColor: 'divider', mb: 2 }}>
        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5, fontSize: '0.7rem', display: 'block', mb: 1.2 }}>
          {singleProduct ? `Compare "${singleProduct}" with:` : 'Or choose a verified showdown:'}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
          {singleProduct ? (
            ['iPhone 16 Pro Max', 'Pixel 9', 'Galaxy S24 Ultra', 'OnePlus 12']
              .filter(name => name.toLowerCase() !== singleProduct.toLowerCase())
              .slice(0, 3)
              .map((candidate, idx) => (
                <Chip
                  key={idx}
                  label={`Compare with ${candidate}`}
                  clickable
                  onClick={() => onSelectComparison(singleProduct, candidate)}
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 700, fontSize: '0.78rem' }}
                />
              ))
          ) : (
            popularShowdowns.map((item, idx) => (
              <Chip
                key={idx}
                label={`${item.p1} vs ${item.p2}`}
                clickable
                onClick={() => onSelectComparison(item.p1, item.p2)}
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 700, fontSize: '0.78rem' }}
              />
            ))
          )}
        </Box>
      </Box>

      {/* Back button */}
      <Button
        variant="text"
        size="small"
        startIcon={<ArrowBackIcon sx={{ fontSize: '0.9rem' }} />}
        onClick={onBackToLanding}
        sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.8rem', color: 'text.secondary' }}
      >
        All Showdowns
      </Button>
    </Box>
  );
}
