import React from 'react';
import { Users, Home, Wallet, AlertCircle } from 'lucide-react';
import { DemographicDemandChartProps } from '../../types/advisory';
import { LanguageCode, getTranslation } from '../../data/translations';

interface ExtendedDemographicChartProps extends DemographicDemandChartProps {
  language?: LanguageCode;
}

export const DemographicDemandChart: React.FC<ExtendedDemographicChartProps> = ({
  data,
  loading = false,
  language = 'en',
}) => {
  const t = getTranslation(language);

  if (loading) {
    return (
      <div className="chart-card chart-loading-state">
        <div className="spinner-sm" />
        <span>{language === 'hi' ? 'जनसांख्यिकीय मांग डेटा लोड हो रहा है...' : 'Loading demographic demand data...'}</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="chart-card chart-empty-state">
        <AlertCircle size={20} className="empty-icon" />
        <span>{language === 'hi' ? 'जनसांख्यिकीय डेटा उपलब्ध नहीं है।' : 'No demographic demand data available.'}</span>
      </div>
    );
  }

  // Localize purchasing power value if needed
  const displayPurchasingPower =
    language === 'hi' && data.purchasingPower.toLowerCase().includes('mod')
      ? 'मध्यम'
      : data.purchasingPower;

  return (
    <div className="chart-card demographic-chart-card">
      <div className="chart-header">
        <div className="chart-title-wrap">
          <Users size={16} className="chart-title-icon" />
          <h4 className="chart-title">{t.chartCatchmentTitle}</h4>
        </div>
        <span className="chart-subtitle">{t.chartCatchmentSub}</span>
      </div>

      <div className="demographic-stats-grid">
        <div className="demo-stat-box">
          <div className="demo-icon-wrap">
            <Users size={18} />
          </div>
          <div className="demo-info">
            <span className="demo-label">{t.chartTotalConsumerBase}</span>
            <strong className="demo-value">{data.population.toLocaleString('en-IN')}</strong>
            <small className="demo-sub">{t.chartTotalConsumerSub}</small>
          </div>
        </div>

        <div className="demo-stat-box">
          <div className="demo-icon-wrap">
            <Home size={18} />
          </div>
          <div className="demo-info">
            <span className="demo-label">{t.chartTargetHouseholds}</span>
            <strong className="demo-value">{data.targetHouseholds.toLocaleString('en-IN')}</strong>
            <small className="demo-sub">{t.chartTargetHouseholdsSub}</small>
          </div>
        </div>

        <div className="demo-stat-box">
          <div className="demo-icon-wrap">
            <Wallet size={18} />
          </div>
          <div className="demo-info">
            <span className="demo-label">{t.chartPurchasingPower}</span>
            <strong className="demo-value">{displayPurchasingPower}</strong>
            <small className="demo-sub">{t.chartPurchasingPowerSub}</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemographicDemandChart;
