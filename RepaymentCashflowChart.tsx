import React from 'react';
import { BarChart3, TrendingUp, AlertCircle } from 'lucide-react';
import { RepaymentCashflowChartProps } from '../../types/advisory';

export const RepaymentCashflowChart: React.FC<RepaymentCashflowChartProps> = ({
  quarterlyRevenue,
  quarterlyOpex,
  quarterlyEMI,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="chart-card chart-loading-state">
        <div className="spinner-sm" />
        <span>Loading cash flow visualization...</span>
      </div>
    );
  }

  const netProfit = Math.max(0, quarterlyRevenue - quarterlyOpex - quarterlyEMI);

  if (quarterlyRevenue <= 0) {
    return (
      <div className="chart-card chart-empty-state">
        <AlertCircle size={20} className="empty-icon" />
        <span>No cash flow data available.</span>
      </div>
    );
  }

  const bars = [
    { label: 'Sales Revenue', amount: quarterlyRevenue, color: '#16a34a', desc: 'Quarterly Sales' },
    { label: 'Operating Cost', amount: quarterlyOpex, color: '#d97706', desc: 'Raw Material & Bills' },
    { label: 'Govt EMI', amount: quarterlyEMI, color: '#2563eb', desc: 'Quarterly Loan Repayment' },
    { label: 'Net Take-Home', amount: netProfit, color: '#15803d', desc: 'Your Net In-Pocket Surplus' },
  ];

  const maxVal = Math.max(...bars.map((b) => b.amount), 1);

  return (
    <div className="chart-card cashflow-chart-card">
      <div className="chart-header">
        <div className="chart-title-wrap">
          <BarChart3 size={16} className="chart-title-icon" />
          <h4 className="chart-title">Quarterly Financial Cash Flow Breakdown</h4>
        </div>
        <span className="chart-subtitle">Estimated quarterly revenue, operating expenses & net surplus</span>
      </div>

      <div className="cashflow-bars-grid">
        {bars.map((bar, idx) => {
          const heightPercent = Math.max(12, Math.round((bar.amount / maxVal) * 100));
          const formatted =
            bar.amount >= 100000
              ? `₹${(bar.amount / 100000).toFixed(2)} L`
              : `₹${bar.amount.toLocaleString('en-IN')}`;

          return (
            <div key={idx} className="cashflow-bar-column">
              <div className="bar-val-label">{formatted}</div>
              <div className="bar-track-outer">
                <div
                  className="bar-fill"
                  style={{ height: `${heightPercent}%`, background: bar.color }}
                />
              </div>
              <div className="bar-title">{bar.label}</div>
              <div className="bar-sub">{bar.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="chart-footer-note">
        <TrendingUp size={14} />
        <span>Net surplus is calculated after deducting raw material costs and quarterly loan installment.</span>
      </div>
    </div>
  );
};

export default RepaymentCashflowChart;
