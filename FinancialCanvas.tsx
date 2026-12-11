import React, { useEffect, useRef } from 'react';
import { LanguageCode, getTranslation } from './data/translations';

interface DonutProps {
  beneficiaryMargin: number;
  concessionalLoan: number;
  totalCost: number;
  language?: LanguageCode;
}

export const FinancialDonutCanvas: React.FC<DonutProps> = ({
  beneficiaryMargin,
  concessionalLoan,
  totalCost,
  language = 'en',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const t = getTranslation(language);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 280;
    const height = 280;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = 105;
    const innerRadius = 72;

    const marginPct = totalCost > 0 ? beneficiaryMargin / totalCost : 0.1;
    const loanPct = 1 - marginPct;

    const startAngle = -Math.PI / 2;
    const marginAngle = startAngle + marginPct * (2 * Math.PI);
    const endAngle = startAngle + 2 * Math.PI;

    // Beneficiary Margin Arc (Golden Amber)
    ctx.beginPath();
    ctx.arc(centerX, centerY, outerRadius, startAngle, marginAngle);
    ctx.arc(centerX, centerY, innerRadius, marginAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = '#d97706';
    ctx.fill();

    // Concessional Loan Arc (Emerald Green)
    ctx.beginPath();
    ctx.arc(centerX, centerY, outerRadius, marginAngle, endAngle);
    ctx.arc(centerX, centerY, innerRadius, endAngle, marginAngle, true);
    ctx.closePath();
    ctx.fillStyle = '#2d6a4f';
    ctx.fill();

    // Center Text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#718075';
    ctx.font = 'bold 10px DM Sans, sans-serif';
    ctx.fillText(t.canvasTotalProject, centerX, centerY - 18);

    ctx.fillStyle = '#183c2b';
    ctx.font = 'bold 18px DM Sans, sans-serif';
    const formattedCost =
      totalCost >= 100000
        ? `₹${(totalCost / 100000).toFixed(2)}${language === 'hi' ? ' लाख' : 'L'}`
        : `₹${totalCost.toLocaleString('en-IN')}`;
    ctx.fillText(formattedCost, centerX, centerY + 2);

    ctx.fillStyle = '#2d6a4f';
    ctx.font = '600 11px DM Sans, sans-serif';
    ctx.fillText(`10% : 90% ${language === 'hi' ? 'ढांचा' : 'Split'}`, centerX, centerY + 22);
  }, [beneficiaryMargin, concessionalLoan, totalCost, language, t]);

  return (
    <div className="canvas-donut-wrapper">
      <canvas ref={canvasRef} className="financial-canvas" />
      <div className="canvas-donut-legend">
        <div className="legend-item">
          <span className="legend-pill" style={{ background: '#d97706' }} />
          <div>
            <strong>{t.legendYourCash}</strong>
            <p>₹{beneficiaryMargin.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="legend-item">
          <span className="legend-pill" style={{ background: '#2d6a4f' }} />
          <div>
            <strong>{t.legendGovtLoan}</strong>
            <p>₹{concessionalLoan.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TimelineProps {
  moratoriumMonths: number;
  tenureYears: number;
  quarterlyEMI: number;
  interestRate: number;
  language?: LanguageCode;
}

export const RepaymentTimelineCanvas: React.FC<TimelineProps> = ({
  moratoriumMonths,
  tenureYears,
  quarterlyEMI,
  interestRate,
  language = 'en',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const t = getTranslation(language);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.parentElement?.clientWidth || 640;
    const height = 140;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const padding = 28;
    const trackY = 58;
    const trackWidth = width - padding * 2;

    const totalMonths = tenureYears * 12;
    const moratoriumRatio = moratoriumMonths / totalMonths;
    // Ensure sufficient width between Month 0 and Moratorium End to prevent text collision
    const moraWidth = Math.max(trackWidth * moratoriumRatio, 160);
    const repayWidth = trackWidth - moraWidth;

    // Track background
    ctx.lineCap = 'round';
    ctx.lineWidth = 14;

    // Moratorium segment (Golden Amber)
    ctx.strokeStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(padding, trackY);
    ctx.lineTo(padding + moraWidth, trackY);
    ctx.stroke();

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(padding + 2, trackY);
    ctx.lineTo(padding + moraWidth, trackY);
    ctx.stroke();

    // Repayment segment (Emerald Green)
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#d1fae5';
    ctx.beginPath();
    ctx.moveTo(padding + moraWidth, trackY);
    ctx.lineTo(padding + trackWidth, trackY);
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(padding + moraWidth, trackY);
    ctx.lineTo(padding + trackWidth - 2, trackY);
    ctx.stroke();

    // Nodes
    const drawNode = (x: number, color: string, label: string, sub: string, align: CanvasTextAlign = 'center') => {
      ctx.beginPath();
      ctx.arc(x, trackY, 8, 0, 2 * Math.PI);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;
      ctx.stroke();

      ctx.textAlign = align;
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 11px DM Sans, sans-serif';
      ctx.fillText(label, x, trackY - 18);

      ctx.fillStyle = '#6b7280';
      ctx.font = '500 10px DM Sans, sans-serif';
      ctx.fillText(sub, x, trackY + 26);
    };

    // Node 0: Month 0 / Loan Disbursal (Left aligned)
    drawNode(padding, '#d97706', t.canvasMonth0, t.canvasLoanDisbursal, 'left');

    // Node 1: Moratorium Ends (Centered with generous 160px spacing)
    drawNode(
      padding + moraWidth,
      '#f59e0b',
      `${t.canvasMonth} ${moratoriumMonths}`,
      `${t.canvasMoratoriumEnds} (${moratoriumMonths}${language === 'hi' ? ' माह' : 'm'})`,
      'center'
    );

    // Node 2: Debt-Free (Right aligned)
    drawNode(padding + trackWidth, '#059669', `${t.canvasYear} ${tenureYears}`, t.canvasDebtFree, 'right');

    // Labels above track
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 10px DM Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`✨ ${t.canvasGracePeriod} (${moratoriumMonths} ${language === 'hi' ? 'माह' : 'MO'})`, padding + moraWidth / 2, trackY - 8);

    ctx.fillStyle = '#065f46';
    ctx.fillText(
      `${t.canvasRepayment} (${tenureYears * 4 - moratoriumMonths / 3} ${language === 'hi' ? 'किस्तें' : 'QUARTERS'} @ ${interestRate}%)`,
      padding + moraWidth + repayWidth / 2,
      trackY - 8
    );
  }, [moratoriumMonths, tenureYears, quarterlyEMI, interestRate, language, t]);

  return (
    <div className="timeline-canvas-container">
      <canvas ref={canvasRef} className="financial-timeline-canvas" />
    </div>
  );
};

interface CashFlowProps {
  quarterlyRevenue: number;
  quarterlyOpex: number;
  quarterlyEMI: number;
  language?: LanguageCode;
}

export const CashFlowBarCanvas: React.FC<CashFlowProps> = ({
  quarterlyRevenue,
  quarterlyOpex,
  quarterlyEMI,
  language = 'en',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const t = getTranslation(language);

  const netProfit = Math.max(0, quarterlyRevenue - quarterlyOpex - quarterlyEMI);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.parentElement?.clientWidth || 600;
    const height = 180;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const items = [
      { label: t.canvasQtrRevenue, amount: quarterlyRevenue, color: '#10b981', sub: t.canvasExpectedSales },
      { label: t.canvasOperatingCost, amount: quarterlyOpex, color: '#f59e0b', sub: t.canvasRawMaterial },
      { label: t.canvasLoanInstallment, amount: quarterlyEMI, color: '#6366f1', sub: t.canvasGovtEmi },
      { label: t.canvasNetInPocket, amount: netProfit, color: '#059669', sub: t.canvasCleanProfit },
    ];

    const maxAmt = Math.max(...items.map((i) => i.amount), 1);
    const startX = 30;
    const availableWidth = width - 60;
    const barWidth = Math.min(65, availableWidth / 4 - 20);
    const spacing = availableWidth / 4;
    const chartBottom = 135;
    const chartHeight = 85;

    // Draw baseline
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(startX - 10, chartBottom);
    ctx.lineTo(width - 20, chartBottom);
    ctx.stroke();

    items.forEach((item, idx) => {
      const x = startX + idx * spacing + (spacing - barWidth) / 2;
      const h = Math.max(8, (item.amount / maxAmt) * chartHeight);
      const y = chartBottom - h;

      // Bar rounded top
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, h, [6, 6, 0, 0]);
      ctx.fill();

      // Amount label on top
      ctx.textAlign = 'center';
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 11px DM Sans, sans-serif';
      const formatted =
        item.amount >= 100000
          ? `₹${(item.amount / 100000).toFixed(1)}${language === 'hi' ? ' लाख' : 'L'}`
          : `₹${(item.amount / 1000).toFixed(0)}${language === 'hi' ? ' हजार' : 'k'}`;
      ctx.fillText(formatted, x + barWidth / 2, y - 6);

      // Label under baseline
      ctx.fillStyle = '#374151';
      ctx.font = '600 11px DM Sans, sans-serif';
      ctx.fillText(item.label, x + barWidth / 2, chartBottom + 16);

      // Subtitle
      ctx.fillStyle = '#9ca3af';
      ctx.font = '400 9px DM Sans, sans-serif';
      ctx.fillText(item.sub, x + barWidth / 2, chartBottom + 29);
    });
  }, [quarterlyRevenue, quarterlyOpex, quarterlyEMI, netProfit, language, t]);

  return (
    <div className="cashflow-canvas-wrapper">
      <canvas ref={canvasRef} className="cashflow-canvas" />
    </div>
  );
};
