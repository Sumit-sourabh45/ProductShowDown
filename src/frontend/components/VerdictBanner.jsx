import React from 'react';
import { Box, Typography, Skeleton, Chip, Tooltip, Link, useTheme } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LinkIcon from '@mui/icons-material/Link';
import { PRODUCT_COLORS } from '../lib/mockProductData';

/**
 * VerdictBanner Component
 * 
 * Answer Engine Visual Hierarchy:
 * Places the AI-generated verdict and winner front and center at the very top of the card.
 * Full dark mode and grey mode support with accessible contrast and verified sources.
 */
export default function VerdictBanner({ verdict, loading, error, products }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  if (loading) {
    return (
      <Box
        sx={{
          p: 2,
          mb: 2,
          borderRadius: 2,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Skeleton variant="circular" width={24} height={24} />
          <Skeleton variant="text" width="40%" height={28} />
          <Skeleton variant="rounded" width={100} height={22} />
        </Box>
        <Skeleton variant="text" width="95%" height={20} />
        <Skeleton variant="text" width="85%" height={20} />
        <Skeleton variant="text" width="60%" height={18} sx={{ mt: 0.5 }} />
      </Box>
    );
  }

  if (!verdict) return null;

  const winnerProduct = products.find(p => p.name === verdict.winner) || products[0];
  const winnerIndex = winnerProduct?.colorIndex || 0;
  const accentColor = PRODUCT_COLORS[winnerIndex] || '#0284c7';

  return (
    <Box
      sx={{
        p: 2,
        mb: 2,
        borderRadius: 2,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderLeft: `4px solid ${accentColor}`,
        boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.04)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top row: Winner callout + badge */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <EmojiEventsIcon sx={{ color: '#eab308', fontSize: '1.25rem' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
            Top Pick: <span style={{ color: accentColor }}>{verdict.winner}</span>
          </Typography>
          <Chip
            label={`Best for ${verdict.winnerReason || 'overall value'}`}
            size="small"
            sx={{
              bgcolor: isDark ? `${accentColor}25` : `${accentColor}15`,
              color: isDark ? '#ffffff' : accentColor,
              fontWeight: 700,
              fontSize: '0.72rem',
              height: 22,
              border: `1px solid ${accentColor}40`,
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <AutoAwesomeIcon sx={{ fontSize: '0.85rem', color: isDark ? '#a78bfa' : '#8b5cf6' }} />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem' }}>
            AI Summary
          </Typography>
        </Box>
      </Box>

      {/* Summary Body */}
      <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.55, mb: 1, fontSize: '0.85rem' }}>
        {verdict.summary}
      </Typography>

      {/* Specific use cases Recommendation Box */}
      {verdict.useCase && (
        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'baseline',
            gap: 0.75,
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', textTransform: 'uppercase', letterSpacing: 0.5, fontSize: '0.65rem', flexShrink: 0 }}>
            Recommendation:
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', fontWeight: 500 }}>
            {verdict.useCase}
          </Typography>
        </Box>
      )}

      {/* Citation sources bar */}
      {verdict.citations && verdict.citations.length > 0 && (
        <Box sx={{ mt: 1.2, pt: 0.8, borderTop: '1px dashed', borderColor: 'divider', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <LinkIcon sx={{ fontSize: '0.75rem' }} /> Verified Sources:
          </Typography>
          {verdict.citations.map((src, idx) => (
            <Tooltip key={idx} title={src.snippet || src.title} arrow placement="top">
              <Link
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  fontSize: '0.7rem',
                  color: isDark ? '#60a5fa' : 'primary.main',
                  textDecoration: 'none',
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)',
                  px: 0.7,
                  py: 0.15,
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                  fontWeight: 600,
                  '&:hover': {
                    textDecoration: 'underline',
                    bgcolor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.09)',
                  },
                }}
              >
                [{idx + 1}] {src.title.split('-')[0].split('|')[0].trim()}
              </Link>
            </Tooltip>
          ))}
        </Box>
      )}
    </Box>
  );
}
