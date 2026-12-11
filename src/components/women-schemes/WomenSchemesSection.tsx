import React, { useEffect, useMemo, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';

interface WomenSchemesSectionProps {
  capital: string;
  category: string;
}

interface WomanScheme {
  id: string;
  name: string;
  ministry: string;
  minCapital: number;
  maxCapital: number;
  industries: string[]; // 'all' or category keys
  support: string;
  eligibility: string;
  url: string;
}

const INDUSTRY_OPTIONS = [
  { key: 'all', label: 'All Industries' },
  { key: 'tiffin', label: 'Tiffin and home food' },
  { key: 'tailoring', label: 'Tailoring and boutique' },
  { key: 'beauty', label: 'Beauty parlour' },
  { key: 'tuition', label: 'Tuition and coaching' },
  { key: 'pickles', label: 'Pickles, papad and masala' },
  { key: 'handicrafts', label: 'Handicrafts and online selling' },
];

// ponytail: static curated India-wide women entrepreneur schemes — instant, zero API key needed
const WOMEN_SCHEMES: WomanScheme[] = [
  {
    id: 'mudra-mahila',
    name: 'PM Mudra Yojana — Mahila Udyam (Shishu / Kishore / Tarun)',
    ministry: 'Ministry of Finance',
    minCapital: 0,
    maxCapital: 1000000,
    industries: ['all'],
    support: 'Collateral-free loan up to ₹10 Lakh (Shishu ≤₹50k, Kishore ≤₹5L, Tarun ≤₹10L); 0.25% women interest rebate at select banks',
    eligibility: 'Any Indian woman starting or expanding a non-farm micro/small enterprise',
    url: 'https://www.mudra.org.in/',
  },
  {
    id: 'pmegp-women',
    name: 'PMEGP (Women Special Category — Rural)',
    ministry: 'Ministry of MSME / KVIC',
    minCapital: 50000,
    maxCapital: 5000000,
    industries: ['tiffin', 'tailoring', 'beauty', 'tuition', 'pickles', 'handicrafts'],
    support: '35% capital subsidy in rural areas (25% urban); only 5% own contribution required from women',
    eligibility: 'Women aged 18+; project cost up to ₹50L (manufacturing) or ₹20L (service)',
    url: 'https://www.kviconline.gov.in/pmegpeportal/',
  },
  {
    id: 'lakhpati-didi',
    name: 'DAY-NRLM / Lakhpati Didi SHG Enterprise Support',
    ministry: 'Ministry of Rural Development',
    minCapital: 5000,
    maxCapital: 500000,
    industries: ['tiffin', 'tailoring', 'beauty', 'pickles', 'handicrafts'],
    support: 'Low-interest SHG loans (interest subvention above 7%) + Revolving Fund & Community Investment Fund',
    eligibility: 'Rural women members of Self-Help Groups (SHGs)',
    url: 'https://aajeevika.gov.in/',
  },
  {
    id: 'pmfme',
    name: 'PMFME (Micro Food Processing Enterprises)',
    ministry: 'Ministry of Food Processing Industries',
    minCapital: 50000,
    maxCapital: 3000000,
    industries: ['pickles', 'tiffin'],
    support: '35% credit-linked capital subsidy (up to ₹10L) + ₹40,000 seed capital per SHG woman member',
    eligibility: 'Individual women entrepreneurs, SHGs, and FPOs in food processing or dairy value-add',
    url: 'https://pmfme.mofpi.gov.in/',
  },
  {
    id: 'udyogini',
    name: 'Udyogini Scheme (Women Development Corp.)',
    ministry: 'Ministry of Women & Child Development',
    minCapital: 10000,
    maxCapital: 300000,
    industries: ['tiffin', 'tailoring', 'beauty', 'pickles', 'handicrafts'],
    support: 'Loans up to ₹3 Lakh with up to 30% subsidy (interest-free/concessional for BPL/SC/ST/widows)',
    eligibility: 'Women aged 18–55 with family income below ₹1.5 Lakh/year (relaxed for widows/disabled)',
    url: 'https://www.myscheme.gov.in/schemes/us',
  },
  {
    id: 'standup-india',
    name: 'Stand-Up India Scheme (Women Greenfield)',
    ministry: 'Ministry of Finance / SIDBI',
    minCapital: 1000000,
    maxCapital: 10000000,
    industries: ['all'],
    support: 'Composite bank loan from ₹10 Lakh to ₹1 Crore (75%–85% project cost, CGTMSE guarantee)',
    eligibility: 'Women aged 18+ setting up a greenfield manufacturing, services, trading, or agri-allied unit',
    url: 'https://www.standupmitra.in/',
  },
  {
    id: 'cent-kalyani',
    name: 'Cent Kalyani / Dena Shakti Women Business Loan',
    ministry: 'Public Sector Banks (CBI / BoB)',
    minCapital: 50000,
    maxCapital: 10000000,
    industries: ['tiffin', 'tailoring', 'beauty', 'tuition', 'pickles', 'handicrafts'],
    support: 'Up to ₹1 Crore collateral-free (under CGTMSE) with 0.25%–0.50% interest concession & zero processing fee',
    eligibility: 'Women entrepreneurs / professionals with ≥50% stake in micro/small enterprise',
    url: 'https://www.centralbankofindia.co.in/',
  },
  {
    id: 'stree-shakti',
    name: 'SBI Stree Shakti Package',
    ministry: 'State Bank of India',
    minCapital: 50000,
    maxCapital: 2500000,
    industries: ['all'],
    support: '0.50% interest concession on loans above ₹2 Lakh; no collateral required up to ₹5 Lakh',
    eligibility: 'Women entrepreneurs holding >50% ownership who completed EDP training',
    url: 'https://sbi.co.in/',
  },
  {
    id: 'mahila-coir',
    name: 'Mahila Coir Yojana',
    ministry: 'Coir Board (Ministry of MSME)',
    minCapital: 15000,
    maxCapital: 500000,
    industries: ['handicrafts', 'tailoring'],
    support: '75% subsidy on motorized coir-spinning ratts/equipment + stipend during skill training',
    eligibility: 'Rural women artisans trained under Coir Board centers',
    url: 'http://coirboard.gov.in/',
  },
  {
    id: 'tread',
    name: 'TREAD (Trade Related Entrepreneurship Assistance)',
    ministry: 'Ministry of MSME',
    minCapital: 50000,
    maxCapital: 3000000,
    industries: ['handicrafts', 'tailoring', 'pickles', 'tiffin'],
    support: 'Up to 30% of total project cost as Government of India grant routed through NGOs + bank credit',
    eligibility: 'Groups of rural/semi-urban women entrepreneurs applying via registered NGOs',
    url: 'https://msme.gov.in/',
  },
  {
    id: 'annapurna',
    name: 'Annapurna Scheme (Food & Catering)',
    ministry: 'State Bank of Mysore / Bharatiya Mahila Bank',
    minCapital: 10000,
    maxCapital: 50000,
    industries: ['tiffin', 'pickles'],
    support: 'Up to ₹50,000 working capital / equipment loan with 1-month EMI moratorium (36-month tenure)',
    eligibility: 'Women starting small food catering, tiffin, or packaged snack units',
    url: 'https://www.myscheme.gov.in/',
  },
  {
    id: 'nlm-livestock',
    name: 'National Livestock Mission (NLM) — Dairy & Poultry',
    ministry: 'Dept. of Animal Husbandry & Dairying',
    minCapital: 100000,
    maxCapital: 5000000,
    industries: ['tiffin', 'pickles'],
    support: '50% capital subsidy (up to ₹25 Lakh for poultry, ₹50 Lakh for sheep/goat/fodder) in two installments',
    eligibility: 'Women farmers, SHGs, and rural entrepreneurs setting up poultry/dairy/fodder units',
    url: 'https://nlm.udyamimitra.in/',
  },
];

export const WomenSchemesSection: React.FC<WomenSchemesSectionProps> = ({ capital, category }) => {
  const initialCap = parseInt(String(capital).replace(/[^\d]/g, ''), 10) || 50000;
  const [capitalInput, setCapitalInput] = useState<string>(String(initialCap));
  const [industry, setIndustry] = useState<string>(category || 'all');
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    const parsedCap = parseInt(String(capital).replace(/[^\d]/g, ''), 10) || 50000;
    setCapitalInput(String(parsedCap));
    setIndustry(category || 'all');
  }, [capital, category]);

  const filteredSchemes = useMemo(() => {
    const cap = parseInt(capitalInput.replace(/[^\d]/g, ''), 10);
    const hasCap = !isNaN(cap) && cap > 0;
    const q = query.trim().toLowerCase();

    return WOMEN_SCHEMES.filter((s) => {
      const industryOk = industry === 'all' || s.industries.includes('all') || s.industries.includes(industry);
      const capitalOk = !hasCap || (cap >= s.minCapital && cap <= s.maxCapital);
      const queryOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.ministry.toLowerCase().includes(q) ||
        s.support.toLowerCase().includes(q) ||
        s.eligibility.toLowerCase().includes(q);
      return industryOk && capitalOk && queryOk;
    });
  }, [capitalInput, industry, query]);

  return (
    <section className="report-section compact-section" id="women-schemes">
      <div className="section-heading">
        <span className="report-kicker">Rural Women Schemes Finder</span>
        <h2>Government Schemes for Women Entrepreneurs (All India)</h2>
        <p>Filter central &amp; bank schemes across India by your capital budget and industry.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <input
          type="number"
          min={0}
          value={capitalInput}
          onChange={(e) => setCapitalInput(e.target.value)}
          placeholder="Capital (₹)"
          aria-label="Capital amount in rupees"
          style={{ flex: '1 1 140px', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5c0', fontSize: '14px' }}
        />
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          aria-label="Industry filter"
          style={{ flex: '1 1 180px', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5c0', fontSize: '14px', background: '#fff' }}
        >
          {INDUSTRY_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
        <div style={{ flex: '2 1 200px', position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={15} style={{ position: 'absolute', left: '10px', color: '#6b7280' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subsidy, SHG, Mudra..."
            aria-label="Search schemes"
            style={{ width: '100%', padding: '9px 12px 9px 32px', borderRadius: '8px', border: '1px solid #cbd5c0', fontSize: '14px' }}
          />
        </div>
      </div>

      <div style={{ fontSize: '13px', color: '#374151', marginBottom: '10px' }}>
        Showing <strong>{filteredSchemes.length}</strong> matching scheme(s)
      </div>

      {filteredSchemes.length === 0 ? (
        <p style={{ fontSize: '13px', color: '#6b7280' }}>
          No schemes matched that exact capital/industry combination — try clearing the capital or switching to All Industries.
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          {filteredSchemes.map((scheme) => (
            <article
              key={scheme.id}
              style={{
                border: '1px solid #dbe5d4',
                borderRadius: '10px',
                padding: '12px 14px',
                background: '#fafcf9',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#183c2b', fontSize: '12px', fontWeight: 600 }}>
                  <Award size={14} />
                  <span>{scheme.ministry}</span>
                </div>
                <h3 style={{ margin: '4px 0', fontSize: '15px', color: '#111827' }}>{scheme.name}</h3>
                <p style={{ margin: '4px 0', fontSize: '13px', color: '#1f2937' }}>{scheme.support}</p>
                <small style={{ color: '#4b5563', display: 'block', fontSize: '12px' }}>
                  <strong>Eligibility:</strong> {scheme.eligibility}
                </small>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', paddingTop: '6px', borderTop: '1px solid #e5ece2' }}>
                <span style={{ color: '#2d6a4f', fontWeight: 600 }}>
                  ₹{scheme.minCapital.toLocaleString('en-IN')} – ₹{scheme.maxCapital.toLocaleString('en-IN')}
                </span>
                <a
                  href={scheme.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#183c2b', fontWeight: 600 }}
                >
                  Portal <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default WomenSchemesSection;
