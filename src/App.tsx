import { useEffect, useRef, useState } from 'react';
import Report from '@/Report';
import { LocationPickerMap } from './components/maps/LocationPickerMap';
import { ComponentLab } from './components/lab/ComponentLab';
import { ProgressBar } from './components/common/ProgressBar';
import { LocationData, AnalysisReportData } from './types/advisory';
import { LanguageCode, getTranslation } from './data/translations';
import { reverseGeocode } from './services/geocoding';
import { MapplsSearchInput } from './components/maps/MapplsSearchInput';
import { syncVyaparContext } from './services/vyaparSync';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Crosshair,
  Languages,
  MapPin,
  MessageSquareText,
  Mic,
  Search,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wallet,
  Scissors,
  Store,
  Wheat,
  type LucideIcon,
} from 'lucide-react';

type Page = 'language' | 'location' | 'capital' | 'category';

const languages: { code: LanguageCode; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'മലയാളം' },
  { code: 'mr', name: 'मराठी' },
  { code: 'gu', name: 'ગુજરાતી' },
];

type CategoryKey = 'tiffin' | 'tailoring' | 'beauty' | 'tuition' | 'pickles' | 'handicrafts';

const categoryList: { key: CategoryKey; icon: LucideIcon }[] = [
  { key: 'tiffin', icon: Utensils },
  { key: 'tailoring', icon: Scissors },
  { key: 'beauty', icon: Sparkles },
  { key: 'tuition', icon: BookOpen },
  { key: 'pickles', icon: Wheat },
  { key: 'handicrafts', icon: ShoppingBag },
];

const pageOrder: Page[] = ['language', 'location', 'capital', 'category'];

function App() {
  const [page, setPage] = useState<Page>('language');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [location, setLocation] = useState('');
  const [selectedLocData, setSelectedLocData] = useState<LocationData | null>(null);
  const [detected, setDetected] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [capital, setCapital] = useState('');
  const [category, setCategory] = useState<CategoryKey | null>(null);
  const [reportState, setReportState] = useState<'setup' | 'loading' | 'success' | 'error' | 'low'>('setup');
  const [analysisData, setAnalysisData] = useState<AnalysisReportData | null>(null);
  const [analysisError, setAnalysisError] = useState('');

  // Isolated development route check for Component Lab (/lab or ?lab=true)
  const [isLab, setIsLab] = useState<boolean>(() => {
    return window.location.pathname.includes('/lab') || window.location.search.includes('lab=true');
  });

  const recognitionRef = useRef<any>(null);
  const t = getTranslation(language);

  // Synchronize pre-report inputs to Copilot context in real-time
  useEffect(() => {
    syncVyaparContext({
      language,
      location: location || selectedLocData?.village || selectedLocData?.address || '',
      availableCapital: capital ? parseInt(capital.replace(/[^\d]/g, ''), 10) || capital : undefined,
      sector: category || undefined,
      sectorId: category || undefined,
    });
  }, [language, location, selectedLocData, capital, category]);

  const selectLanguage = (code: LanguageCode) => setLanguage(code);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Location access is not available on this device.');
      return;
    }
    setGeocoding(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setDetected(true);
        try {
          const geoRes = await reverseGeocode(lat, lng, language);
          const finalAddress = geoRes.address || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
          const villageName = geoRes.village || finalAddress;
          setLocation(finalAddress);
          setSelectedLocData({
            address: finalAddress,
            village: villageName,
            district: geoRes.district || '',
            state: geoRes.state || '',
            lat,
            lng,
          });
        } catch (_) {
          const locStr = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
          setLocation(locStr);
          setSelectedLocData({
            address: locStr,
            village: locStr,
            lat,
            lng,
          });
        } finally {
          setGeocoding(false);
          setLocationError('');
        }
      },
      () => {
        setGeocoding(false);
        setLocationError(t.locationAccessError);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };


  const toggleMic = () => {
    setSpeechError('');
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError(t.speechUnsupported);
      return;
    }
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = language === 'hi' ? 'hi-IN' : language;
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setLocation(transcript.trim());
      setDetected(false);
    };
    recognition.onerror = () => setSpeechError(t.speechError);
    recognition.onend = () => setListening(false);
    recognition.start();
    setListening(true);
  };

  useEffect(() => () => recognitionRef.current?.stop(), []);

  const goBack = () => {
    const idx = pageOrder.indexOf(page);
    if (idx > 0) setPage(pageOrder[idx - 1]);
  };

  const handleStepClick = (stepId: string) => {
    if (stepId === 'report') {
      if (category && capital && location) {
        generateReport();
      }
      return;
    }
    setPage(stepId as Page);
  };

  const generateReport = async () => {
    if (!category) return;
    setReportState('loading');
    setAnalysisData(null);
    setAnalysisError('');

    const activeLocData: LocationData = {
      ...selectedLocData,
      village: location || selectedLocData?.village,
      address: location || selectedLocData?.address,
    };

    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';
      const response = await fetch(`${apiBaseUrl}/api/advice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location,
          locationData: activeLocData,
          category,
          capital,
          language,
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.error || `Advice service returned ${response.status}`);
      }

      const aiResult: Partial<AnalysisReportData> = await response.json();
      const requiredFields = [
        'business', 'heading', 'scale', 'overview', 'population', 'households',
        'purchasingPower', 'livelihood', 'marketAccess', 'supplyDistance',
        'insight', 'pricingStrategy', 'localNote', 'recommendation',
      ] as const;
      const requiredArrays = [
        'customers', 'channels', 'opportunities', 'strengths', 'weaknesses',
        'swotOpportunities', 'threats', 'risks', 'products',
      ] as const;
      const hasRequiredArrays = requiredArrays.every((field) => {
        const value = aiResult[field];
        return Array.isArray(value) && value.length > 0;
      });
      // A deployed API may still be rolling out the optional financialPlan
      // extension. Its absence must not discard an otherwise complete Gemini
      // market analysis; FinancialModule retains its existing live calculator
      // until that generated plan is available.
      const isComplete = requiredFields.every((field) => Boolean(aiResult[field]))
        && hasRequiredArrays
        && Boolean(aiResult.recommendedOpportunity);

      if (!isComplete) {
        throw new Error('Advice service returned an incomplete structured analysis');
      }

      setAnalysisData(aiResult as AnalysisReportData);
      setReportState('success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach the advice service.';
      console.error('Unable to generate Gemini analysis:', err);
      setAnalysisError(message);
      setReportState('error');
    }
  };

  const handleExitLab = () => {
    setIsLab(false);
    if (window.location.pathname.includes('/lab') || window.location.search.includes('lab=true')) {
      window.history.replaceState(null, '', '/');
    }
  };

  if (isLab) {
    return <ComponentLab onExit={handleExitLab} />;
  }

  if (reportState !== 'setup' && category) {
    return (
      <Report
        category={category}
        location={location}
        locationData={selectedLocData}
        capital={capital}
        state={reportState}
        language={language}
        onRetry={generateReport}
        onBack={() => setReportState('setup')}
        onExplore={() => {
          setReportState('setup');
          setPage('category');
          setCategory(null);
        }}
        onStepNavigate={(step) => {
          if (step === 'report') return;
          setReportState('setup');
          setPage(step);
        }}
        analysisData={analysisData || undefined}
        errorMessage={analysisError}
      />
    );
  }

  return (
    <main className="app-shell">
      <div className="app-frame">
        <header className="topbar">
          <div className="topbar-brand-row">
            <img src="/logo.png" alt="Vyapa₹Sathi" className="app-brand-logo" />
            <button
              className="back-button"
              onClick={goBack}
              aria-label={t.back}
              style={{ visibility: page === 'language' ? 'hidden' : 'visible' }}
            >
              <ArrowLeft size={18} strokeWidth={2} />
              <span>{t.back}</span>
            </button>
          </div>
          <button className="language-mini" onClick={() => setPage('language')} aria-label={t.languageTitle}>
            <Languages size={15} />
            <span>{languages.find((item) => item.code === language)?.name}</span>
            <ChevronDown size={13} />
          </button>
        </header>
        <ProgressBar currentStep={page} language={language} onStepClick={handleStepClick} />

        <div className="content-wrap">
          {page === 'language' && (
            <section className="page-section language-page" aria-labelledby="language-title">
              <h1 id="language-title">{t.chooseLanguage}</h1>
              <p className="intro">{t.chooseLanguageHint}</p>
              <div className="language-title-row">
                <div>
                  <h2>{t.languageTitle}</h2>
                  <p>{t.languageHint}</p>
                </div>
                <Languages className="section-icon" size={25} />
              </div>
              <div className="language-grid">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    className={`language-option ${language === item.code ? 'selected' : ''}`}
                    onClick={() => selectLanguage(item.code)}
                  >
                    <span>{item.name}</span>
                    {language === item.code && <Check size={17} />}
                  </button>
                ))}
              </div>
              <button className="primary-button" onClick={() => setPage('location')}>
                {t.continue}
                <ArrowRight size={18} />
              </button>
            </section>
          )}

          {page === 'location' && (
            <section className="page-section location-page" aria-labelledby="location-title">
              <div className="icon-badge">
                <MapPin size={22} strokeWidth={1.7} />
              </div>
              <h1 id="location-title">{t.locationTitle}</h1>
              <p className="intro">{t.locationHint}</p>

              <div className="location-card manual-card">
                <div className="option-icon">
                  <Search size={18} />
                </div>
                <div className="location-card-copy">
                  <h2>{t.enterManually}</h2>
                  <p>{t.manualHint}</p>
                  <div className="search-input">
                    <Search size={16} />
                    <MapplsSearchInput
                      value={location}
                      onChange={(event) => {
                        const val = event.target.value;
                        setLocation(val);
                        setSelectedLocData(null);
                        setDetected(false);
                      }}
                      onLocationSelected={(locData) => {
                        setSelectedLocData(locData);
                        const name = locData.address || locData.village || '';
                        if (name) setLocation(name);
                      }}
                      placeholder={t.locationPlaceholder}
                    />
                    <button
                      className={`mic-button ${listening ? 'listening' : ''}`}
                      onClick={toggleMic}
                      aria-label="Voice input"
                      type="button"
                    >
                      <Mic size={17} />
                    </button>
                  </div>
                  {listening && <p className="mic-status">{t.listening}</p>}
                  {speechError && <p className="location-error">{speechError}</p>}
                </div>
              </div>

              {/* Mappls GIS Location Map */}
              <div className="location-map-wrapper">
                <LocationPickerMap
                  initialLocation={selectedLocData}
                  onLocationSelected={(locData) => {
                    setSelectedLocData(locData);
                    const name = locData.village || locData.address || '';
                    if (name) setLocation(name);
                  }}
                  height="340px"
                />
              </div>

              <div className="or-divider">
                <span>{t.or}</span>
              </div>

              <button className="location-card current-card" onClick={requestLocation} type="button">
                <div className="option-icon">
                  <Crosshair size={18} />
                </div>
                <div className="location-card-copy">
                  <h2>{t.useCurrent}</h2>
                  <p>
                    {geocoding
                      ? (language === 'hi' ? 'सटीक पता खोजा जा रहा है...' : 'Finding accurate address...')
                      : (detected && location ? location : t.currentHint)}
                  </p>
                </div>
                <ArrowRight size={17} className="card-arrow" />
              </button>

              {locationError && <p className="location-error">{locationError}</p>}

              <button className="primary-button" disabled={!selectedLocData} onClick={() => setPage('capital')}>
                {t.continueLocation}
                <ArrowRight size={18} />
              </button>
            </section>
          )}

          {page === 'capital' && (
            <section className="page-section capital-page" aria-labelledby="capital-title">
              <div className="icon-badge">
                <Wallet size={25} strokeWidth={1.7} />
              </div>
              <h1 id="capital-title">{t.capitalTitle}</h1>
              <p className="intro">{t.capitalHint}</p>
              <div className="form-block">
                <div className="capital-input-row">
                  <span className="currency-symbol">{t.rupees}</span>
                  <input
                    inputMode="numeric"
                    value={capital}
                    onChange={(event) => setCapital(event.target.value.replace(/[^\d]/g, ''))}
                    placeholder={t.capitalPlaceholder}
                  />
                </div>
                <div className="quick-amounts">
                  {[10000, 50000, 100000, 500000].map((amt) => (
                    <button
                      key={amt}
                      className={`quick-amount ${capital === String(amt) ? 'selected' : ''}`}
                      onClick={() => setCapital(String(amt))}
                      type="button"
                    >
                      {t.rupees}{amt.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>
              <button className="primary-button" disabled={!capital} onClick={() => setPage('category')}>
                {t.continue}
                <ArrowRight size={18} />
              </button>
            </section>
          )}

          {page === 'category' && (
            <section className="page-section category-page" aria-labelledby="category-title">
              <div className="icon-badge">
                <Store size={25} strokeWidth={1.7} />
              </div>
              <h1 id="category-title">{t.categoryTitle}</h1>
              <p className="intro">{t.categoryHint}</p>
              <div className="category-grid">
                {categoryList.map((cat) => {
                  const Icon = cat.icon;
                  const catData = t.categories[cat.key];
                  return (
                    <button
                      key={cat.key}
                      className={`category-option ${category === cat.key ? 'selected' : ''}`}
                      onClick={() => setCategory(cat.key)}
                      type="button"
                    >
                      <span className="category-icon">
                        <Icon size={22} strokeWidth={1.7} />
                      </span>
                      <span className="category-text">
                        <span className="category-name">{catData.name}</span>
                        <span className="category-sub">({catData.sub})</span>
                      </span>
                      {category === cat.key && <Check size={18} className="category-check" />}
                    </button>
                  );
                })}
              </div>
              <button className="primary-button" disabled={!category} onClick={generateReport}>
                <Sparkles size={17} /> {t.generateReportBtn}
                <ArrowRight size={18} />
              </button>
            </section>
          )}
        </div>
        <footer className="app-footer">
          <MessageSquareText size={15} /> {t.footer}
        </footer>
      </div>
    </main>
  );
}

export default App;
