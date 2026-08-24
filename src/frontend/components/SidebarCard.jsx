import React from 'react';
import { Box, Typography, Avatar, Button, LinearProgress, Skeleton, useTheme } from '@mui/material';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { PRODUCT_COLORS, SCORE_LABELS } from '../lib/mockProductData';

/**
 * SidebarCard Component
 * 
 * Compact verdict card designed specifically for constrained panel widths (~320–380px).
 * Demonstrates context-appropriate density with theme-adaptive styling in light, dark, and lightsOut modes.
 */
export default function SidebarCard({ products, verdict, loading, onExpand }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  if (!products || products.length === 0) return null;

  const topDimensions = ['performance', 'camera', 'value', 'features'];

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 380,
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        p: 2,
        boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.04)',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Products Row with Avatars */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 1, mb: 1.5, pb: 1.25, borderBottom: '1px solid', borderColor: 'divider' }}>
        {products.map((product, pIdx) => {
          const color = PRODUCT_COLORS[product.colorIndex || pIdx];
          return (
            <React.Fragment key={product.name}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', minWidth: 0, flex: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: color,
                    width: 36,
                    height: 36,
                    fontSize: '0.95rem',
                    mb: 0.5,
                    boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                  }}
                >
                  {product.logo || product.brand?.[0]}
                </Avatar>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.8rem', color: 'text.primary', lineHeight: 1.2, noWrap: true, width: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {product.name}
                </Typography>
                <Typography variant="caption" sx={{ color: color, fontWeight: 700, fontSize: '0.75rem' }}>
                  {product.price}
                </Typography>
              </Box>
              {pIdx < products.length - 1 && (
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.disabled', px: 0.5 }}>
                  VS
                </Typography>
              )}
            </React.Fragment>
          );
        })}
      </Box>

      {/* One-Line Verdict Box with theme-adaptive background and text */}
      {loading ? (
        <Box sx={{ mb: 1.5 }}>
          <Skeleton variant="text" width="90%" height={20} />
          <Skeleton variant="text" width="75%" height={20} />
        </Box>
      ) : verdict ? (
        <Box
          sx={{
            p: 1.25,
            mb: 1.5,
            borderRadius: 1.5,
            bgcolor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.03)',
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1,
          }}
        >
          <EmojiEventsIcon sx={{ color: '#eab308', fontSize: '1.15rem', mt: 0.2, flexShrink: 0 }} />
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', display: 'block', fontSize: '0.78rem' }}>
              Verdict: {verdict.winner}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem', lineHeight: 1.4, display: 'block' }}>
              Best for {verdict.winnerReason || 'overall performance'}.
            </Typography>
          </Box>
        </Box>
      ) : null}

      {/* Comparative Score Bars */}
      <Box sx={{ mb: 1.75 }}>
        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.5, fontSize: '0.65rem', display: 'block', mb: 0.75 }}>
          Score Breakdown
        </Typography>

        {topDimensions.map(key => (
          <Box key={key} sx={{ mb: 0.85 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.2 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 600 }}>
                {SCORE_LABELS[key]}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.35 }}>
              {products.map((product, pIdx) => {
                const color = PRODUCT_COLORS[product.colorIndex || pIdx];
                const score = product.scores?.[key] || 50;
                return (
                  <Box key={product.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="caption" sx={{ width: 44, fontSize: '0.66rem', color: 'text.secondary', noWrap: true, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {product.name.split(' ')[0]}
                    </Typography>
                    <Box sx={{ flex: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={score}
                        sx={{
                          height: 5,
                          borderRadius: 2.5,
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: color,
                            borderRadius: 2.5,
                          },
                        }}
                      />
                    </Box>
                    <Typography variant="caption" sx={{ width: 22, textAlign: 'right', fontSize: '0.68rem', fontWeight: 700, color: 'text.primary' }}>
                      {score}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Expand FullScreen Button (Demonstrating SDK switchFullScreen) */}
      <Button
        fullWidth
        variant="contained"
        size="small"
        onClick={onExpand}
        endIcon={<OpenInFullIcon sx={{ fontSize: '0.85rem !important' }} />}
        sx={{
          textTransform: 'none',
          fontWeight: 700,
          fontSize: '0.78rem',
          borderRadius: 1.5,
          py: 0.8,
          bgcolor: 'primary.main',
          color: '#ffffff',
          boxShadow: 'none',
          '&:hover': {
            bgcolor: 'primary.dark',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          },
        }}
      >
        Expand Full Comparison
      </Button>
    </Box>
  );
}
