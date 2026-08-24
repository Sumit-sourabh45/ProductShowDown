import React, { useState } from 'react';
import { Box, Typography, Card, CardActionArea, Chip, Avatar, useTheme } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import BoltIcon from '@mui/icons-material/Bolt';
import { SUGGESTED_COMPARISONS, getProductData, PRODUCT_COLORS } from '../lib/mockProductData';

/**
 * ComparisonSuggestions Component
 * 
 * Default Landing & Discovery Screen for Product Showdown.
 * Mainline specifications: Max width 720px, ~600px optimal card height.
 * Full dark mode & lightsOut mode compatibility.
 */
export default function ComparisonSuggestions({ onSelectComparison, isSidebar = false }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allCategories = ['All', ...SUGGESTED_COMPARISONS.map(c => c.category)];

  const filteredComparisons = selectedCategory === 'All'
    ? SUGGESTED_COMPARISONS.flatMap(c => c.items.map(item => ({ ...item, category: c.category, icon: c.icon })))
    : (SUGGESTED_COMPARISONS.find(c => c.category === selectedCategory)?.items || [])
        .map(item => ({ ...item, category: selectedCategory, icon: SUGGESTED_COMPARISONS.find(c => c.category === selectedCategory)?.icon }));

  // Compact Sidebar Layout
  if (isSidebar) {
    return (
      <Box
        sx={{
          width: '100%',
          maxWidth: 380,
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          p: 1.75,
          boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.04)',
          boxSizing: 'border-box',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, pb: 0.75, borderBottom: '1px solid', borderColor: 'divider' }}>
          <BoltIcon sx={{ color: 'primary.main', fontSize: '1.15rem' }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.85rem', color: 'text.primary' }}>
            Popular Showdowns
          </Typography>
        </Box>

        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.25, fontSize: '0.72rem' }}>
          Click a suggestion below or search any comparison in the search bar above:
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.85 }}>
          {filteredComparisons.slice(0, 5).map((comp, idx) => (
            <Card
              key={idx}
              variant="outlined"
              sx={{
                borderRadius: 1.5,
                borderColor: 'divider',
                bgcolor: 'background.paper',
                transition: 'all 0.15s ease-in-out',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                  transform: 'translateY(-1px)',
                },
              }}
            >
              <CardActionArea
                onClick={() => onSelectComparison(comp.p1, comp.p2)}
                sx={{ p: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.76rem', color: 'text.primary', noWrap: true }}>
                    {comp.p1}
                  </Typography>
                  <Chip
                    label="VS"
                    size="small"
                    sx={{
                      height: 16,
                      fontSize: '0.6rem',
                      fontWeight: 800,
                      bgcolor: isDark ? 'rgba(240, 95, 64, 0.2)' : 'primary.50',
                      color: 'primary.main',
                      px: 0.2,
                    }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.76rem', color: 'text.primary', noWrap: true }}>
                    {comp.p2}
                  </Typography>
                </Box>
                <CompareArrowsIcon sx={{ fontSize: '0.85rem', color: 'text.secondary', ml: 0.5 }} />
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </Box>
    );
  }

  // Full Mainline Landing Page (Strict Max-Width 720px & ~600px Height Fit)
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 720,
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
      {/* Hero Header */}
      <Box sx={{ textAlign: 'center', mb: 1.5, pt: 0.5 }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            px: 1.25,
            py: 0.35,
            borderRadius: 3,
            bgcolor: isDark ? 'rgba(240, 95, 64, 0.15)' : 'primary.50',
            border: '1px solid',
            borderColor: isDark ? 'rgba(240, 95, 64, 0.3)' : 'primary.100',
            mb: 0.75,
          }}
        >
          <CompareArrowsIcon sx={{ color: 'primary.main', fontSize: '1rem' }} />
          <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: 0.5, textTransform: 'uppercase', fontSize: '0.68rem' }}>
            Product Showdown
          </Typography>
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.25, fontSize: { xs: '1.15rem', sm: '1.25rem' } }}>
          Choose a Showdown to Compare
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 540, mx: 'auto', fontSize: '0.8rem', lineHeight: 1.45 }}>
          Click any suggested showdown below or compare any products directly in the search bar above to see live specs, 6-dimension benchmark scores, and AI verdicts.
        </Typography>
      </Box>

      {/* Category Filter Tabs */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'center', mb: 1.75 }}>
        {allCategories.map(cat => {
          const isSelected = selectedCategory === cat;
          return (
            <Chip
              key={cat}
              label={cat}
              clickable
              onClick={() => setSelectedCategory(cat)}
              variant={isSelected ? 'filled' : 'outlined'}
              color={isSelected ? 'primary' : 'default'}
              sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                height: 26,
                borderRadius: 1.5,
                px: 0.25,
                borderColor: isSelected ? 'primary.main' : 'divider',
                bgcolor: isSelected ? 'primary.main' : 'transparent',
                color: isSelected ? '#ffffff' : 'text.primary',
                '&:hover': {
                  bgcolor: isSelected ? 'primary.dark' : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)'),
                },
              }}
            />
          );
        })}
      </Box>

      {/* Comparisons Grid (2 columns on tablet/desktop, 1 column on mobile) */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.25 }}>
        {filteredComparisons.map((comp, idx) => {
          const p1Data = getProductData(comp.p1);
          const p2Data = getProductData(comp.p2);

          return (
            <Card
              key={idx}
              variant="outlined"
              sx={{
                borderRadius: 2,
                borderColor: 'divider',
                bgcolor: 'background.paper',
                transition: 'all 0.18s ease-in-out',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: isDark ? '0 4px 12px rgba(240, 95, 64, 0.25)' : '0 4px 12px rgba(240, 95, 64, 0.12)',
                  transform: 'translateY(-1.5px)',
                },
              }}
            >
              <CardActionArea
                onClick={() => onSelectComparison(comp.p1, comp.p2)}
                sx={{ p: 1.5 }}
              >
                {/* Category tag */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 0.4 }}>
                    <span>{comp.icon}</span> {comp.category}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.7rem' }}>
                    Compare ⚡
                  </Typography>
                </Box>

                {/* Product Names Row */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0.75, mb: 1 }}>
                  {/* Product 1 */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mb: 0.2 }}>
                      <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: PRODUCT_COLORS[0] }}>
                        {p1Data.logo || comp.p1[0]}
                      </Avatar>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.8rem', color: 'text.primary', noWrap: true }}>
                        {comp.p1}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', pl: 0.2 }}>
                      {p1Data.brand}
                    </Typography>
                  </Box>

                  {/* VS Badge */}
                  <Chip
                    label="VS"
                    size="small"
                    sx={{
                      height: 18,
                      fontWeight: 900,
                      fontSize: '0.62rem',
                      bgcolor: 'primary.main',
                      color: '#ffffff',
                      px: 0.4,
                      borderRadius: 1,
                    }}
                  />

                  {/* Product 2 */}
                  <Box sx={{ flex: 1, minWidth: 0, textAlign: 'right' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.6, mb: 0.2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.8rem', color: 'text.primary', noWrap: true }}>
                        {comp.p2}
                      </Typography>
                      <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: PRODUCT_COLORS[1] }}>
                        {p2Data.logo || comp.p2[0]}
                      </Avatar>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', pr: 0.2 }}>
                      {p2Data.brand}
                    </Typography>
                  </Box>
                </Box>

                {/* Bottom Action Hint */}
                <Box sx={{ pt: 0.6, borderTop: '1px dashed', borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.68rem' }}>
                    Click to view side-by-side analysis
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
