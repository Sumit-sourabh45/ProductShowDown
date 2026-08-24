import React from 'react';
import { Box, Typography, Chip, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';
import { PRODUCT_COLORS } from '../lib/mockProductData';

/**
 * ProsConsChips Component
 * 
 * Accessible pros/cons chips pairing clear color coding with explicit check/cancel icons.
 * Fully supports dark mode and light theme contrast requirements.
 */
export default function ProsConsChips({ products }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  if (!products || products.length === 0) return null;

  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', mb: 1.2, fontSize: '0.9rem' }}>
        Key Strengths & Trade-offs
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${products.length}, 1fr)` }, gap: 1.5 }}>
        {products.map((product, pIdx) => {
          const color = PRODUCT_COLORS[product.colorIndex || pIdx];
          return (
            <Box
              key={product.name}
              sx={{
                p: 1.5,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                borderTop: `3px solid ${color}`,
                boxShadow: isDark ? '0 1px 4px rgba(0,0,0,0.2)' : '0 1px 4px rgba(0,0,0,0.02)',
              }}
            >
              {/* Product Header */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.2 }}>
                <Box
                  sx={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    bgcolor: color,
                  }}
                />
                <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.85rem', color: 'text.primary' }}>
                  {product.name}
                </Typography>
              </Box>

              {/* Pros Section */}
              <Box sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.6 }}>
                  <ThumbUpAltOutlinedIcon sx={{ fontSize: '0.8rem', color: '#16a34a' }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: isDark ? '#4ade80' : '#16a34a', textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: 0.5 }}>
                    Pros
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
                  {(product.pros || []).map((pro, idx) => (
                    <Chip
                      key={`pro-${idx}`}
                      icon={<CheckCircleIcon sx={{ fontSize: '0.85rem !important', color: isDark ? '#4ade80 !important' : '#16a34a !important' }} />}
                      label={pro}
                      size="small"
                      sx={{
                        justifyContent: 'flex-start',
                        height: 'auto',
                        py: 0.5,
                        px: 0.3,
                        bgcolor: isDark ? 'rgba(34, 197, 94, 0.12)' : '#f0fdf4',
                        color: isDark ? '#86efac' : '#15803d',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(34, 197, 94, 0.25)' : '#bbf7d0',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          textAlign: 'left',
                          lineHeight: 1.3,
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Cons Section */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.6 }}>
                  <ThumbDownAltOutlinedIcon sx={{ fontSize: '0.8rem', color: '#dc2626' }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: isDark ? '#f87171' : '#dc2626', textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: 0.5 }}>
                    Cons & Limitations
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
                  {(product.cons || []).map((con, idx) => (
                    <Chip
                      key={`con-${idx}`}
                      icon={<CancelOutlinedIcon sx={{ fontSize: '0.85rem !important', color: isDark ? '#f87171 !important' : '#ef4444 !important' }} />}
                      label={con}
                      size="small"
                      sx={{
                        justifyContent: 'flex-start',
                        height: 'auto',
                        py: 0.5,
                        px: 0.3,
                        bgcolor: isDark ? 'rgba(239, 68, 68, 0.12)' : '#fef2f2',
                        color: isDark ? '#fca5a5' : '#b91c1c',
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(239, 68, 68, 0.25)' : '#fecaca',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          textAlign: 'left',
                          lineHeight: 1.3,
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
