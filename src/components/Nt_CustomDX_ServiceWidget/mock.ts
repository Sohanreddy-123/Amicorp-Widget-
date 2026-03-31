// @ts-nocheck
const countries = [
  'Australia', 'Canada', 'Europe', 'Malaysia', 'Netherlands', 'Singapore', 'Russia', 'Qatar', 'United Kingdom',
  'France', 'Germany', 'Italy', 'Spain', 'Japan', 'United States', 'China', 'India', 'Brazil', 'Mexico',
  'Thailand', 'Turkey', 'Switzerland', 'Sweden', 'Norway', 'New Zealand', 'South Africa', 'South Korea',
  'United Arab Emirates', 'Portugal', 'Greece'
];

const majorCountries = new Set([
  'Australia', 'Canada', 'Europe', 'Malaysia', 'Netherlands', 'Singapore', 'Russia', 'Qatar', 'United Kingdom'
]);

const serviceCatalog = [
  {
    service: 'Company Management Services',
    iconSource: 'fa-solid fa-building-user',
    products: [
      'International Business Company (IBC)',
      'Limited Partnership (LP)',
      'US Corporations',
      'Foundation',
      'LLC Multi-member',
      'Sociedad Limitada (SL)',
      'Naamloze Vennootschap (NV)',
      'Private Limited Company',
      'Public Limited Company',
      'Offshore Company'
    ]
  },
  {
    service: 'Financial Markets Services',
    iconSource: 'fa-solid fa-sack-dollar',
    products: [
      'Fund',
      'Fondo de Inversión Privado (FIP)',
      'VBI/DEIF',
      'Hedge Fund',
      'Private Equity Fund',
      'Real Estate Fund',
      'Mutual Fund',
      'Index Fund',
      'Venture Capital Fund',
      'Debt Fund'
    ]
  },
  {
    service: 'Fund Administration Services',
    iconSource: 'fa-solid fa-circle-dollar-to-slot',
    products: [
      'Brokerage Service',
      'Trading Account Setup',
      'Portfolio Management',
      'Investment Advisory',
      'Derivatives Trading'
    ]
  },
  {
    service: 'Trust Management Services',
    iconSource: 'fa-solid fa-handshake-angle',
    products: [
      'Family Trust',
      'Charitable Trust',
      'Asset Protection Trust',
      'Revocable Trust',
      'Irrevocable Trust'
    ]
  }
];

const productBasePrices = {
  'International Business Company (IBC)': 320,
  'Limited Partnership (LP)': 280,
  'US Corporations': 300,
  Foundation: 260,
  'LLC Multi-member': 340,
  'Sociedad Limitada (SL)': 220,
  'Naamloze Vennootschap (NV)': 360,
  'Private Limited Company': 250,
  'Public Limited Company': 390,
  'Offshore Company': 310,
  Fund: 350,
  'Fondo de Inversión Privado (FIP)': 330,
  'VBI/DEIF': 300,
  'Hedge Fund': 420,
  'Private Equity Fund': 460,
  'Real Estate Fund': 410,
  'Mutual Fund': 320,
  'Index Fund': 290,
  'Venture Capital Fund': 440,
  'Debt Fund': 310,
  'Brokerage Service': 200,
  'Trading Account Setup': 180,
  'Portfolio Management': 260,
  'Investment Advisory': 240,
  'Derivatives Trading': 280,
  'Family Trust': 230,
  'Charitable Trust': 210,
  'Asset Protection Trust': 290,
  'Revocable Trust': 220,
  'Irrevocable Trust': 270
};

const packageTypes = ['Starter', 'Compliance', 'Full-Compliance'];
const priceMultiplier = {
  Starter: 1,
  Compliance: 1.32,
  'Full-Compliance': 1.65
};

const source = [];
countries.forEach(country => {
  serviceCatalog.forEach(({ service, iconSource, products }) => {
    products.forEach(product => {
      packageTypes.forEach(pkg => {
        source.push({
          IsActive: true,
          IconSource: iconSource,
          Service: service,
          Product: product,
          Country: country,
          IsMajor: majorCountries.has(country),
          'Package Type': pkg,
          Price: Math.round(productBasePrices[product] * priceMultiplier[pkg])
        });
      });
    });
  });
});

// Add-on services mock data comes from the provided reference table screenshot.
// Offices are not present in the table, so we omit them (UI hides subtitle when missing).
const addOnServicesSource = [
  { IsActive: true, Name: 'Accounting Services', Country: 'Australia', Price: 25 },
  { IsActive: true, Name: 'Audit as a Service (AaS)', Country: 'Canada', Price: 40 },
  { IsActive: true, Name: 'Compliance Services', Country: 'Europe', Price: 30 },
  { IsActive: true, Name: 'Consulting Services (One- Time)', Country: 'Malaysia', Price: 35 },
  { IsActive: true, Name: 'Data sourcing & analysis', Country: 'Netherlands', Price: 20 },
  { IsActive: true, Name: 'Data Protection Services', Country: 'Singapore', Price: 45 },
  { IsActive: true, Name: 'Finance Business Partnering Services', Country: 'Russia', Price: 15 },
  { IsActive: true, Name: 'General Consulting Services', Country: 'Qatar', Price: 28 },
  { IsActive: true, Name: 'HR Support Services', Country: 'United Kingdom', Price: 32 },
  { IsActive: true, Name: 'IT and IT hosting services (BPO)', Country: 'France', Price: 18 },
  { IsActive: true, Name: 'Legal Support Services', Country: 'Germany', Price: 42 },
  { IsActive: true, Name: 'Tax Assurance Services', Country: 'Spain', Price: 38 },
  { IsActive: true, Name: 'Training & Support Services', Country: 'Japan', Price: 27 },
  { IsActive: true, Name: 'Accounting Services', Country: 'United States', Price: 29 },
  { IsActive: true, Name: 'Audit as a Service (AaS)', Country: 'China', Price: 36 },
  { IsActive: true, Name: 'Compliance Services', Country: 'India', Price: 19 },
  { IsActive: true, Name: 'Consulting Services (One- Time)', Country: 'Brazil', Price: 44 },
  { IsActive: true, Name: 'Data sourcing & analysis', Country: 'Mexico', Price: 12 },
  { IsActive: true, Name: 'Data Protection Services', Country: 'Thailand', Price: 47 },
  { IsActive: true, Name: 'Finance Business Partnering Services', Country: 'Turkey', Price: 23 },
  { IsActive: true, Name: 'General Consulting Services', Country: 'Switzerland', Price: 31 },
  { IsActive: true, Name: 'HR Support Services', Country: 'Sweden', Price: 26 },
  { IsActive: true, Name: 'IT and IT hosting services (BPO)', Country: 'Norway', Price: 39 },
  { IsActive: true, Name: 'Legal Support Services', Country: 'New Zealand', Price: 17 },
  { IsActive: true, Name: 'Tax Assurance Services', Country: 'South Korea', Price: 24 },
  { IsActive: true, Name: 'Training & Support Services', Country: 'United Arab Emirates', Price: 33 },
  { IsActive: true, Name: 'Accounting Services', Country: 'Portugal', Price: 14 },
  { IsActive: true, Name: 'Audit as a Service (AaS)', Country: 'Greece', Price: 49 },
  { IsActive: true, Name: 'Compliance Services', Country: 'Australia', Price: 21 },
  { IsActive: true, Name: 'Consulting Services (One- Time)', Country: 'Canada', Price: 37 },
  { IsActive: true, Name: 'Data sourcing & analysis', Country: 'Europe', Price: 16 },
  { IsActive: true, Name: 'Data Protection Services', Country: 'Malaysia', Price: 48 },
  { IsActive: true, Name: 'Finance Business Partnering Services', Country: 'Netherlands', Price: 13 },
  { IsActive: true, Name: 'General Consulting Services', Country: 'Singapore', Price: 34 },
  { IsActive: true, Name: 'HR Support Services', Country: 'Russia', Price: 46 },
  { IsActive: true, Name: 'IT and IT hosting services (BPO)', Country: 'Qatar', Price: 11 },
  { IsActive: true, Name: 'Legal Support Services', Country: 'United Kingdom', Price: 50 }
];

const configProps = {
  label: 'Service widget',
  header: 'Choose your JURISDICTION',
  datasource: {
    source,
    fields: {}
  },
  jurisdictionDatasource: {
    source: countries.map(country => ({
      Country: country,
      IsMajor: majorCountries.has(country)
    })),
    fields: {}
  },
  addonDatasource: {
    source: addOnServicesSource,
    fields: {}
  }
};

export default configProps;
