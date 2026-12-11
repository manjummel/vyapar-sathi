import React, { useState } from 'react';
import { ArrowLeft, Layers, MapPin, BarChart3 } from 'lucide-react';
import { MapComponent } from '../maps/MapComponent';
import { PriceComparisonChart } from '../charts/PriceComparisonChart';
import { CompetitorDensityChart } from '../charts/CompetitorDensityChart';
import { DemographicDemandChart } from '../charts/DemographicDemandChart';
import { FinancialBreakdownChart } from '../charts/FinancialBreakdownChart';
import { RepaymentCashflowChart } from '../charts/RepaymentCashflowChart';
import { LocationData, MapMarker, PriceItemData, CompetitorData, DemographicDemandData } from '../../types/advisory';

export const ComponentLab: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'maps' | 'charts' | 'states'>('all');
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [isLoadingState, setIsLoadingState] = useState(false);

  // Sample test data
  const sampleLocation: LocationData = {
    village: 'Chandipur',
    block: 'Suryagarh',
    district: 'Lakhisarai',
    state: 'Bihar',
    lat: 25.125,
    lng: 86.08,
  };

  const sampleMarkers: MapMarker[] = [
    {
      id: 'comp-1',
      title: 'Local Milk Depot (500m)',
      lat: 25.128,
      lng: 86.085,
      type: 'competitor',
      description: 'General dairy reseller',
    },
    {
      id: 'comp-2',
      title: 'Block Haat Center (2.5km)',
      lat: 25.115,
      lng: 86.075,
      type: 'poi',
      description: 'Weekly morning market link',
    },
  ];

  const sampleProducts: PriceItemData[] = [
    { name: 'Fresh Milk (1L)', start: 58, rangeMin: 56, rangeMax: 62, demand: 'High' },
    { name: 'Paneer (1kg)', start: 360, rangeMin: 340, rangeMax: 380, demand: 'High' },
    { name: 'Curd (200g)', start: 20, rangeMin: 18, rangeMax: 22, demand: 'Medium' },
  ];

  const sampleCompetitors: CompetitorData = {
    within5: 3,
    within10: 7,
    block: 12,
    level: 'Medium',
    types: ['Local retail outlets', 'Informal milk sellers', 'Established dairy hubs'],
  };

  const sampleDemographics: DemographicDemandData = {
    population: 18500,
    targetHouseholds: 4100,
    purchasingPower: 'Moderate',
  };

  return (
    <div className="lab-shell">
      <header className="lab-topbar">
        <div className="lab-title-area">
          <button className="lab-back-btn" onClick={onExit}>
            <ArrowLeft size={16} /> Exit Lab to Main App
          </button>
          <h2>🔬 Component Testing Laboratory</h2>
          <span className="lab-tag">DEV ONLY</span>
        </div>

        <div className="lab-controls">
          <label className="lab-toggle-label">
            <input
              type="checkbox"
              checked={isEmptyState}
              onChange={(e) => setIsEmptyState(e.target.checked)}
            />
            <span>Simulate Empty Data</span>
          </label>

          <label className="lab-toggle-label">
            <input
              type="checkbox"
              checked={isLoadingState}
              onChange={(e) => setIsLoadingState(e.target.checked)}
            />
            <span>Simulate Loading State</span>
          </label>
        </div>
      </header>

      <div className="lab-container">
        <nav className="lab-tabs">
          <button
            className={`lab-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            <Layers size={15} /> All Components
          </button>
          <button
            className={`lab-tab ${activeTab === 'maps' ? 'active' : ''}`}
            onClick={() => setActiveTab('maps')}
          >
            <MapPin size={15} /> Map Component
          </button>
          <button
            className={`lab-tab ${activeTab === 'charts' ? 'active' : ''}`}
            onClick={() => setActiveTab('charts')}
          >
            <BarChart3 size={15} /> Graph Components
          </button>
        </nav>

        <div className="lab-grid">
          {/* MAP COMPONENT */}
          {(activeTab === 'all' || activeTab === 'maps') && (
            <section className="lab-card">
              <div className="lab-card-header">
                <h3>1. Base Map Component (Mappls Integration)</h3>
                <small>Reusable, props-driven map layer</small>
              </div>
              <MapComponent
                location={isEmptyState ? null : sampleLocation}
                radiusKm={10}
                markers={isEmptyState ? [] : sampleMarkers}
                height="340px"
              />
            </section>
          )}

          {/* CHARTS SECTION */}
          {(activeTab === 'all' || activeTab === 'charts') && (
            <>
              <section className="lab-card">
                <div className="lab-card-header">
                  <h3>2. Price Comparison Chart</h3>
                </div>
                <PriceComparisonChart
                  products={isEmptyState ? [] : sampleProducts}
                  loading={isLoadingState}
                />
              </section>

              <section className="lab-card">
                <div className="lab-card-header">
                  <h3>3. Competitor Density Chart</h3>
                </div>
                <CompetitorDensityChart
                  data={isEmptyState ? undefined : sampleCompetitors}
                  loading={isLoadingState}
                />
              </section>

              <section className="lab-card">
                <div className="lab-card-header">
                  <h3>4. Demographic Demand Chart</h3>
                </div>
                <DemographicDemandChart
                  data={isEmptyState ? undefined : sampleDemographics}
                  loading={isLoadingState}
                />
              </section>

              <section className="lab-card">
                <div className="lab-card-header">
                  <h3>5. 10:90 Financial Capital Breakdown</h3>
                </div>
                <FinancialBreakdownChart
                  marginAmount={isEmptyState ? 0 : 50000}
                  loanAmount={isEmptyState ? 0 : 450000}
                  projectCost={isEmptyState ? 0 : 500000}
                  loading={isLoadingState}
                />
              </section>

              <section className="lab-card">
                <div className="lab-card-header">
                  <h3>6. Repayment & Cash Flow Bar Chart</h3>
                </div>
                <RepaymentCashflowChart
                  quarterlyRevenue={isEmptyState ? 0 : 180000}
                  quarterlyOpex={isEmptyState ? 0 : 95000}
                  quarterlyEMI={isEmptyState ? 0 : 21500}
                  loading={isLoadingState}
                />
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComponentLab;
