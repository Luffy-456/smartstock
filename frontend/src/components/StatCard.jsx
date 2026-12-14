import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, color = 'emerald', trend = null }) => {
  const colorMap = {
    emerald: {
      bg: 'linear-gradient(135deg, #eff0e4 0%, #dfe4cf 100%)',
      text: '#526843',
      border: 'rgba(82, 104, 67, 0.2)',
    },
    primary: {
      bg: 'linear-gradient(135deg, #eff0e4 0%, #dfe4cf 100%)',
      text: '#526843',
      border: 'rgba(82, 104, 67, 0.2)',
    },
    success: {
      bg: 'linear-gradient(135deg, #edf2eb 0%, #dce8df 100%)',
      text: '#4b7056',
      border: 'rgba(75, 112, 86, 0.2)',
    },
    teal: {
      bg: 'linear-gradient(135deg, #edf2ef 0%, #dce8e1 100%)',
      text: '#4b6c5a',
      border: 'rgba(75, 108, 90, 0.2)',
    },
    warning: {
      bg: 'linear-gradient(135deg, #f4f0e2 0%, #e9dfc2 100%)',
      text: '#8b7140',
      border: 'rgba(139, 113, 64, 0.2)',
    },
    danger: {
      bg: 'linear-gradient(135deg, #f4ebe6 0%, #ead8cf 100%)',
      text: '#98604a',
      border: 'rgba(152, 96, 74, 0.2)',
    },
    purple: {
      bg: 'linear-gradient(135deg, #efedf0 0%, #e0dce2 100%)',
      text: '#665d6b',
      border: 'rgba(102, 93, 107, 0.2)',
    },
  };

  const scheme = colorMap[color] || colorMap.emerald;

  return (
    <div className="stat-card-modern h-100">
      <div className="d-flex align-items-start justify-content-between mb-2">
        <span className="text-uppercase fw-bold text-muted" style={{ fontSize: '0.725rem', letterSpacing: '0.06em' }}>
          {title}
        </span>
        {Icon && (
          <div
            className="stat-icon-container shadow-sm"
            style={{
              background: scheme.bg,
              color: scheme.text,
              border: `1px solid ${scheme.border}`,
            }}
          >
            <Icon size={22} strokeWidth={2.2} />
          </div>
        )}
      </div>

      <div className="stat-value mb-1">{value}</div>

      <div className="d-flex align-items-center justify-content-between flex-wrap gap-1 mt-2">
        {subtitle && (
          <span className="text-secondary small fw-medium" style={{ fontSize: '0.8rem' }}>
            {subtitle}
          </span>
        )}
        {trend && (
          <span
            className="badge rounded-pill fw-semibold"
            style={{
              backgroundColor: trend.isPositive ? '#ecfdf5' : '#fff1f2',
              color: trend.isPositive ? '#065f46' : '#9f1239',
              fontSize: '0.725rem',
              padding: '0.25rem 0.5rem',
            }}
          >
            {trend.text}
          </span>
        )}
      </div>
    </div>
  );
};
