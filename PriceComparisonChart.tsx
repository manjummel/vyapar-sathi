import React from 'react';
import { Tag, TrendingUp, AlertCircle } from 'lucide-react';
import { PriceComparisonChartProps } from '../../types/advisory';
import { LanguageCode, getTranslation } from '../../data/translations';

interface ExtendedPriceChartProps extends PriceComparisonChartProps {
  language?: LanguageCode;
}

export const PriceComparisonChart: React.FC<ExtendedPriceChartProps> = ({
  products = [],
  loading = false,
  title,
  language = 'en',
}) => {
  const t = getTranslation(language);
  const chartTitle = title || t.priceChartTitle;

  const getDemandText = (demand: string) => {
    if (language === 'hi') {
      if (demand.toLowerCase() === 'high') return 'उच्च मांग';
      if (demand.toLowerCase() === 'medium') return 'मध्यम मांग';
      return 'सामान्य मांग';
    }
    return `${demand} Demand`;
  };

  if (loading) {
    return (
      <div className="chart-card chart-loading-state">
        <div className="spinner-sm" />
        <span>{language === 'hi' ? 'मूल्य तुलना डेटा लोड हो रहा है...' : 'Loading price comparison data...'}</span>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="chart-card chart-empty-state">
        <AlertCircle size={20} className="empty-icon" />
        <span>{language === 'hi' ? 'इस श्रेणी के लिए मूल्य तुलना डेटा उपलब्ध नहीं है।' : 'No price comparison data available for this category.'}</span>
      </div>
    );
  }

  return (
    <div className="chart-card price-chart-card">
      <div className="chart-header">
        <div className="chart-title-wrap">
          <Tag size={16} className="chart-title-icon" />
          <h4 className="chart-title">{chartTitle}</h4>
        </div>
        <span className="chart-subtitle">{t.priceChartSub}</span>
      </div>

      <div className="price-list">
        {products.map((item, idx) => {
          const rangeSpan = Math.max(item.rangeMax - item.rangeMin, 1);
          const posPercent = Math.min(
            100,
            Math.max(0, ((item.start - item.rangeMin) / rangeSpan) * 100)
          );

          return (
            <div key={idx} className="price-item-row">
              <div className="price-item-meta">
                <div className="price-item-name-wrap">
                  <span className="price-item-name">{item.name}</span>
                  <span className={`demand-badge demand-${item.demand.toLowerCase()}`}>
                    {getDemandText(item.demand)}
                  </span>
                </div>
                <div className="price-value-tag">
                  <strong>₹{item.start.toLocaleString('en-IN')}</strong>
                  <small>
                    {language === 'hi'
                      ? ` (बाज़ार दायरा: ₹${item.rangeMin} – ₹${item.rangeMax})`
                      : ` (Market Range: ₹${item.rangeMin} – ₹${item.rangeMax})`}
                  </small>
                </div>
              </div>

              {/* Range bar visualization */}
              <div className="price-bar-track" aria-label={`Price range for ${item.name}`}>
                <div className="price-bar-fill" style={{ width: '100%' }} />
                <div
                  className="price-pin-marker"
                  style={{ left: `${posPercent}%` }}
                  title={`${t.recommendedStartPrice}: ₹${item.start}`}
                >
                  <span className="pin-dot" />
                  <span className="pin-label">₹{item.start}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="chart-footer-note">
        <TrendingUp size={14} />
        <span>{t.priceChartFooter}</span>
      </div>
    </div>
  );
};

export default PriceComparisonChart;
