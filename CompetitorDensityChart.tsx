import React from 'react';
import { Users, ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';
import { CompetitorDensityChartProps } from '../../types/advisory';

export const CompetitorDensityChart: React.FC<CompetitorDensityChartProps> = ({
  data,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="chart-card chart-loading-state">
        <div className="spinner-sm" />
        <span>Loading competitor analysis data...</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="chart-card chart-empty-state">
        <AlertCircle size={20} className="empty-icon" />
        <span>No competitor density data available.</span>
      </div>
    );
  }

  const levelColor =
    data.level === 'High' ? '#dc2626' : data.level === 'Medium' ? '#d97706' : '#16a34a';

  const maxVal = Math.max(data.within5, data.within10, data.block, 1);

  return (
    <div className="chart-card competitor-chart-card">
      <div className="chart-header">
        <div className="chart-title-wrap">
          <Users size={16} className="chart-title-icon" />
          <h4 className="chart-title">Competitor & Market Density</h4>
        </div>
        <div className="competition-level-pill" style={{ borderColor: levelColor, color: levelColor }}>
          <ShieldAlert size={12} />
          <span>{data.level} Competition Level</span>
        </div>
      </div>

      <div className="density-bars-grid">
        <div className="density-bar-item">
          <div className="density-bar-header">
            <span className="density-label">Within 5 km (Core)</span>
            <strong className="density-count">{data.within5} Outlets</strong>
          </div>
          <div className="density-track">
            <div
              className="density-fill fill-core"
              style={{ width: `${(data.within5 / maxVal) * 100}%` }}
            />
          </div>
        </div>

        <div className="density-bar-item">
          <div className="density-bar-header">
            <span className="density-label">Within 10 km (Catchment)</span>
            <strong className="density-count">{data.within10} Outlets</strong>
          </div>
          <div className="density-track">
            <div
              className="density-fill fill-catchment"
              style={{ width: `${(data.within10 / maxVal) * 100}%` }}
            />
          </div>
        </div>

        <div className="density-bar-item">
          <div className="density-bar-header">
            <span className="density-label">Entire Block Radius</span>
            <strong className="density-count">{data.block} Outlets</strong>
          </div>
          <div className="density-track">
            <div
              className="density-fill fill-block"
              style={{ width: `${(data.block / maxVal) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {data.types && data.types.length > 0 && (
        <div className="competitor-types-list">
          <span className="types-title">Common Local Outlets:</span>
          <div className="types-tags">
            {data.types.map((t: string, idx: number) => (
              <span key={idx} className="type-tag">
                <CheckCircle2 size={12} /> {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CompetitorDensityChart;
