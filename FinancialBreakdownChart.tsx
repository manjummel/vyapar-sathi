import React from 'react';
import { Wallet, Landmark, AlertCircle } from 'lucide-react';
import { FinancialBreakdownChartProps } from '../../types/advisory';

export const FinancialBreakdownChart: React.FC<FinancialBreakdownChartProps> = ({
  marginAmount,
  loanAmount,
  projectCost,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="chart-card chart-loading-state">
        <div className="spinner-sm" />
        <span>Loading financial breakdown...</span>
      </div>
    );
  }

  if (!projectCost || projectCost <= 0) {
    return (
      <div className="chart-card chart-empty-state">
        <AlertCircle size={20} className="empty-icon" />
        <span>No project breakdown data available.</span>
      </div>
    );
  }

  const marginPercent = Math.round((marginAmount / projectCost) * 100);
  const loanPercent = Math.round((loanAmount / projectCost) * 100);

  return (
    <div className="chart-card financial-breakdown-card">
      <div className="chart-header">
        <div className="chart-title-wrap">
          <Landmark size={16} className="chart-title-icon" />
          <h4 className="chart-title">10:90 Project Capital Structure</h4>
        </div>
        <span className="chart-subtitle">Beneficiary Margin vs Govt Concessional Loan</span>
      </div>

      <div className="breakdown-content-row">
        {/* SVG Donut Chart */}
        <div className="donut-svg-wrapper">
          <svg viewBox="0 0 100 100" className="donut-svg">
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#2d6a4f"
              strokeWidth="16"
              strokeDasharray={`${loanPercent * 2.38} 238`}
              strokeDashoffset="0"
              transform="rotate(-90 50 50)"
            />
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#d97706"
              strokeWidth="16"
              strokeDasharray={`${marginPercent * 2.38} 238`}
              strokeDashoffset={`-${loanPercent * 2.38}`}
              transform="rotate(-90 50 50)"
            />
            <text x="50" y="45" textAnchor="middle" className="donut-center-label">
              PROJECT COST
            </text>
            <text x="50" y="60" textAnchor="middle" className="donut-center-val">
              ₹{projectCost >= 100000 ? `${(projectCost / 100000).toFixed(2)} L` : projectCost.toLocaleString('en-IN')}
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="breakdown-legend">
          <div className="legend-row">
            <div className="legend-indicator" style={{ background: '#d97706' }} />
            <div className="legend-info">
              <span className="legend-title">Entrepreneur Margin ({marginPercent}%)</span>
              <strong className="legend-amount">₹{marginAmount.toLocaleString('en-IN')}</strong>
              <small className="legend-note">Your required starting cash</small>
            </div>
          </div>

          <div className="legend-row">
            <div className="legend-indicator" style={{ background: '#2d6a4f' }} />
            <div className="legend-info">
              <span className="legend-title">Govt Scheme Loan ({loanPercent}%)</span>
              <strong className="legend-amount">₹{loanAmount.toLocaleString('en-IN')}</strong>
              <small className="legend-note">Concessional capital support</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialBreakdownChart;
