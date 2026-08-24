import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import {
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { PRODUCT_COLORS, SCORE_LABELS } from '../lib/mockProductData';

function CustomChartTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        p: 1,
        borderRadius: 1.5,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
      }}
    >
      <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', display: 'block', mb: 0.3, fontSize: '0.72rem' }}>
        {payload[0]?.payload?.dimension}
      </Typography>
      {payload.map((entry, idx) => (
        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, my: 0.2 }}>
          <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: entry.color }} />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.7rem' }}>
            {entry.name}:
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.7rem' }}>
            {entry.value}/100
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

/**
 * RadarChart Component
 * 
 * Plots normalized scores across 6 shared dimensions using Recharts.
 * Adapts grid lines, labels, and ticks for light, dark, and lightsOut modes.
 */
export default function RadarChart({ products }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  if (!products || products.length === 0) return null;

  const dimensionKeys = Object.keys(SCORE_LABELS);
  const chartData = dimensionKeys.map(key => {
    const row = {
      dimension: SCORE_LABELS[key],
      fullKey: key,
    };
    products.forEach(p => {
      row[p.name] = p.scores?.[key] || 50;
    });
    return row;
  });

  return (
    <Box sx={{ mb: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.9rem' }}>
          Multi-Dimensional Capability Index
        </Typography>

        {/* Custom Clean Product Legend */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {products.map((product, pIdx) => {
            const color = PRODUCT_COLORS[product.colorIndex || pIdx];
            return (
              <Box key={product.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color }} />
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.75rem' }}>
                  {product.name}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          p: 1.5,
          bgcolor: 'background.paper',
          boxShadow: isDark ? '0 1px 4px rgba(0,0,0,0.2)' : '0 1px 4px rgba(0,0,0,0.02)',
        }}
      >
        <ResponsiveContainer width="100%" height={260}>
          <RechartsRadarChart data={chartData} cx="50%" cy="50%" outerRadius="66%">
            <PolarGrid stroke={isDark ? 'rgba(255, 255, 255, 0.15)' : '#e2e8f0'} strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fill: isDark ? '#cbd5e1' : '#475569', fontSize: 10.5, fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: isDark ? '#64748b' : '#94a3b8', fontSize: 8.5 }}
              tickCount={5}
            />

            {products.map((product, pIdx) => {
              const color = PRODUCT_COLORS[product.colorIndex || pIdx];
              return (
                <Radar
                  key={product.name}
                  name={product.name}
                  dataKey={product.name}
                  stroke={color}
                  fill={color}
                  fillOpacity={isDark ? 0.28 : 0.18}
                  strokeWidth={2}
                  isAnimationActive={true}
                  animationDuration={500}
                />
              );
            })}

            <Tooltip content={<CustomChartTooltip />} />
          </RechartsRadarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}
