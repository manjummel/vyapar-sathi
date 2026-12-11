import React from 'react';
import { Check, MapPin, Wallet, Store, FileText, Globe, type LucideIcon } from 'lucide-react';
import { LanguageCode, getTranslation } from '../../data/translations';

export type AppStepId = 'language' | 'location' | 'capital' | 'category' | 'report';

interface ProgressBarProps {
  currentStep: AppStepId;
  language: LanguageCode;
  onStepClick?: (step: AppStepId) => void;
  className?: string;
}

const stepList: { id: AppStepId; index: number; icon: LucideIcon }[] = [
  { id: 'language', index: 1, icon: Globe },
  { id: 'location', index: 2, icon: MapPin },
  { id: 'capital', index: 3, icon: Wallet },
  { id: 'category', index: 4, icon: Store },
  { id: 'report', index: 5, icon: FileText },
];

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  language,
  onStepClick,
  className = '',
}) => {
  const t = getTranslation(language);

  const currentStepObj = stepList.find((s) => s.id === currentStep) || stepList[0];
  const currentIndex = currentStepObj.index;
  const progressPercent = Math.round((currentIndex / stepList.length) * 100);

  const getStepLabel = (id: AppStepId) => {
    switch (id) {
      case 'language':
        return t.steps.language;
      case 'location':
        return t.steps.location;
      case 'capital':
        return t.steps.capital;
      case 'category':
        return t.steps.category;
      case 'report':
        return t.steps.report;
    }
  };

  return (
    <div className={`top-progress-container ${className}`} role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
      {/* Completely green top progress line */}
      <div className="progress-track-bg">
        <div
          className="progress-track-fill"
          style={{ width: `${progressPercent}%` }}
        >
          <div className="progress-glow-tip" />
        </div>
      </div>

      {/* Step Info & Interactive Steps Bar */}
      <div className="progress-bar-content">
        <div className="progress-meta-row">
          <div className="step-counter-badge">
            <span className="step-num-pill">
              {t.step} {currentIndex} {t.of} {stepList.length}
            </span>
            <span className="step-current-title">
              {getStepLabel(currentStep)}
            </span>
          </div>
        </div>

        {/* Step Nodes Row */}
        <div className="step-nodes-row">
          {stepList.map((step) => {
            const isCompleted = step.index < currentIndex;
            const isCurrent = step.index === currentIndex;
            const isClickable = Boolean(onStepClick && (isCompleted || isCurrent));

            return (
              <button
                key={step.id}
                type="button"
                className={`step-node-item ${isCurrent ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isClickable ? 'clickable' : ''}`}
                onClick={() => {
                  if (isClickable && onStepClick) {
                    onStepClick(step.id);
                  }
                }}
                disabled={!isClickable}
                aria-label={`${t.step} ${step.index}: ${getStepLabel(step.id)}`}
              >
                <div className="step-node-circle">
                  {isCompleted ? (
                    <Check size={14} strokeWidth={2.5} className="step-check-icon" />
                  ) : (
                    <span className="step-node-number">{step.index}</span>
                  )}
                  {isCurrent && <span className="active-pulse-ring" />}
                </div>

                <div className="step-node-text-wrap">
                  <span className="step-node-name">{getStepLabel(step.id)}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
