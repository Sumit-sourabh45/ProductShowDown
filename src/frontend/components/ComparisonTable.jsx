import React from 'react';
import {
  Box,
  Typography,
  Avatar,
  Tooltip,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { PRODUCT_COLORS, SPEC_LABELS } from '../lib/mockProductData';

function CitationChip({ source, index, color }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  if (!source) return null;

  return (
    <Tooltip title={`${source.title}: "${source.snippet || ''}"`} arrow placement="top">
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isDark ? `${color}30` : `${color}15`,
          color: isDark ? '#ffffff' : color,
          borderRadius: '4px',
          padding: '1px 5px',
          fontSize: '0.65rem',
          fontWeight: 700,
          textDecoration: 'none',
          marginLeft: '6px',
          verticalAlign: 'middle',
          border: `1px solid ${color}44`,
        }}
        onClick={e => e.stopPropagation()}
      >
        [{index + 1}]
      </a>
    </Tooltip>
  );
}

/**
 * ComparisonTable Component
 * 
 * Semantic, theme-adaptive table supporting light, grey, and dark/lightsOut modes.
 * Displays comparative spec rows with clean padding and no hardcoded blinding white backgrounds.
 */
export default function ComparisonTable({ products }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isNarrow = useMediaQuery(theme.breakpoints.down('sm'));

  if (!products || products.length === 0) return null;

  const specKeys = Object.keys(SPEC_LABELS);

  // Stacked Layout for narrow mobile viewports
  if (isNarrow) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2.5 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.9rem' }}>
          Specification Comparison
        </Typography>
        {products.map((product, pIdx) => {
          const color = PRODUCT_COLORS[product.colorIndex || pIdx];
          return (
            <Box
              key={product.name}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden',
                bgcolor: 'background.paper',
              }}
            >
              {/* Card Header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                  p: 1.25,
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : `${color}10`,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: color,
                    width: 32,
                    height: 32,
                    fontSize: '0.9rem',
                  }}
                >
                  {product.logo || product.brand?.[0]}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.85rem', color: 'text.primary', noWrap: true }}>
                    {product.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                    {product.brand}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: color, fontSize: '0.85rem' }}>
                    {product.price || '—'}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.25 }}>
                    <StarIcon sx={{ color: '#eab308', fontSize: '0.75rem' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.72rem' }}>
                      {product.rating || '—'}/5
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Spec Rows */}
              <Box sx={{ p: 1.25 }}>
                {specKeys.map(key => (
                  <Box
                    key={key}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      py: 0.6,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', minWidth: 90, fontSize: '0.72rem' }}>
                      {SPEC_LABELS[key]}
                    </Typography>
                    <Typography variant="body2" sx={{ textAlign: 'right', fontSize: '0.78rem', color: 'text.primary', maxWidth: '65%' }}>
                      {product.specs?.[key] || '—'}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    );
  }

  // Full Semantic Adaptive Table for Desktop & Tablet
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', mb: 1, fontSize: '0.9rem' }}>
        Specification Comparison
      </Typography>
      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          borderRadius: 2,
          borderColor: 'divider',
          bgcolor: 'background.paper',
          overflow: 'hidden',
        }}
      >
        <Table size="small" aria-label="Product specifications comparison table">
          <TableHead>
            <TableRow
              sx={{
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
              }}
            >
              <TableCell
                sx={{
                  py: 1.25,
                  px: 1.5,
                  width: '24%',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  borderColor: 'divider',
                }}
              >
                Attributes
              </TableCell>
              {products.map((product, pIdx) => {
                const color = PRODUCT_COLORS[product.colorIndex || pIdx];
                return (
                  <TableCell
                    key={product.name}
                    sx={{
                      py: 1.25,
                      px: 1.5,
                      width: `${76 / products.length}%`,
                      borderColor: 'divider',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar
                        sx={{
                          bgcolor: color,
                          width: 28,
                          height: 28,
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        {product.logo || product.brand?.[0]}
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.82rem', color: 'text.primary', lineHeight: 1.2, noWrap: true }}>
                          {product.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                          {product.brand}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* Overall Score Row */}
            <TableRow sx={{ bgcolor: 'background.paper' }}>
              <TableCell sx={{ py: 1, px: 1.5, fontWeight: 700, fontSize: '0.78rem', color: 'text.primary', borderColor: 'divider' }}>
                Overall Rating
              </TableCell>
              {products.map((product, pIdx) => {
                const color = PRODUCT_COLORS[product.colorIndex || pIdx];
                return (
                  <TableCell key={product.name} sx={{ py: 1, px: 1.5, borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <StarIcon sx={{ color: '#eab308', fontSize: '0.95rem' }} />
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.82rem', color: 'text.primary' }}>
                        {product.rating || '—'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                        / 5.0
                      </Typography>
                      <CitationChip source={product.sources?.[0]} index={pIdx} color={color} />
                    </Box>
                  </TableCell>
                );
              })}
            </TableRow>

            {/* Spec Attributes Rows */}
            {specKeys.map((key, rowIdx) => (
              <TableRow
                key={key}
                sx={{
                  bgcolor: rowIdx % 2 === 0
                    ? (isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)')
                    : 'background.paper',
                }}
              >
                <TableCell sx={{ py: 0.9, px: 1.5, fontWeight: 600, fontSize: '0.76rem', color: 'text.secondary', borderColor: 'divider' }}>
                  {SPEC_LABELS[key]}
                </TableCell>
                {products.map((product, pIdx) => {
                  const color = PRODUCT_COLORS[product.colorIndex || pIdx];
                  const val = product.specs?.[key] || '—';
                  const isPrice = key === 'price';
                  return (
                    <TableCell
                      key={product.name}
                      sx={{
                        py: 0.9,
                        px: 1.5,
                        borderColor: 'divider',
                        fontSize: '0.78rem',
                        fontWeight: isPrice ? 800 : 500,
                        color: isPrice ? color : 'text.primary',
                      }}
                    >
                      <span>{val}</span>
                      {isPrice && (
                        <CitationChip source={product.sources?.[1] || product.sources?.[0]} index={pIdx + 3} color={color} />
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
