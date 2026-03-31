import { useCallback, useEffect, useMemo, useState } from 'react';
import { withConfiguration } from '@pega/cosmos-react-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuildingUser,
  faCircleCheck,
  faCircleDollarToSlot,
  faHandshakeAngle,
  faSackDollar
} from '@fortawesome/free-solid-svg-icons';
import type { PConnFieldProps } from '../shared/PConnProps';
import '../shared/create-nonce';

import StyledNtCustomDxServiceWidgetWrapper from './styles';

interface NtCustomDxServiceWidgetProps extends PConnFieldProps {
  datasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  jurisdictionDatasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  addonDatasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  productDatasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  packageDatasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  packageBenefitDatasource?: {
    source?: Array<Record<string, any>>;
    fields?: Record<string, unknown>;
  };
  header?: string;
  createCaseClassName?: string;
  createCaseFlowType?: string;
  createCaseContainerName?: string;
  createCaseOpenViewAfterCreate?: boolean;
}

interface CatalogRow {
  IsActive: boolean;
  IconSource: string;
  Service: string;
  Product: string;
  Country: string;
  IsMajor: boolean;
  'Package Type': 'Starter' | 'Compliance' | 'Full-Compliance';
  Price: number;
}

interface JurisdictionRow {
  Country: string;
  IsMajor: boolean;
}

interface PackageRow {
  Name: string;
  PackageID: string;
  GovtFee: number;
}

interface PackageBenefitRow {
  PackageID: string;
  Description: string;
}

const DATA_PAGE_SERVICES_BY_COUNTRY = 'D_GetServiceByCountry';
const PARAM_COUNTRY_NAME = 'Country';
const DATA_PAGE_PRODUCTS_BY_SERVICE = 'D_GetProductByService';
const PARAM_PRODUCT_COUNTRY = 'Country';
const PARAM_PRODUCT_SERVICE = 'Service';
const DATA_PAGE_ACTIVE_COUNTRIES = 'D_ActiveCountries';
/** Exact Pega data page name for add-on services (no parameters). */
const DATA_PAGE_ADD_ON_SERVICES = 'D_GetAddOnService';
const DATA_PAGE_PACKAGE_LIST = 'D_PackageList';
const DATA_PAGE_PACKAGE_BENEFIT_LIST = 'D_PackageBenefitList';

function extractRowsFromResponse(response: unknown): Array<Record<string, any>> {
  const resp = response as Record<string, unknown> | null | undefined;
  if (!resp) return [];
  if (Array.isArray(resp.data)) {
    return resp.data as Array<Record<string, any>>;
  }
  const nested = resp.data as Record<string, unknown> | undefined;
  if (nested && Array.isArray(nested.data)) {
    return nested.data as Array<Record<string, any>>;
  }
  return [];
}

function normalizePackageName(value: string): string {
  return value.toLowerCase().replace(/[\s-_]/g, '');
}

const TOP_STAGES = [
  { id: 1 as const, label: 'Services' },
  { id: 2 as const, label: 'Details' },
  { id: 3 as const, label: 'Packages' },
  { id: 4 as const, label: 'Payment' }
];

const LEFT_STEPS = [
  { id: 1 as const, title: 'Jurisdiction', subtitle: 'Choose the jurisdiction.' },
  { id: 2 as const, title: 'Services', subtitle: 'Select services to get started.' },
  { id: 3 as const, title: 'Products', subtitle: 'Choose the products of your choice.' },
  { id: 4 as const, title: 'Add on Services', subtitle: 'Find additional services that fit your needs.' }
];

const DETAIL_STEPS = [
  { id: 1 as const, title: 'Personal Details', subtitle: 'Provide your information.' },
  { id: 2 as const, title: 'Business', subtitle: 'Explain your business.' }
];

function IconSearch() {
  return (
    <svg className='search-icon' width='18' height='18' viewBox='0 0 24 24' aria-hidden>
      <path
        fill='currentColor'
        d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'
      />
    </svg>
  );
}

function IconCheck({ small }: { small?: boolean }) {
  return (
    <svg
      className={small ? 'icon-check icon-check--sm' : 'icon-check'}
      width={small ? 10 : 12}
      height={small ? 10 : 12}
      viewBox='0 0 24 24'
      aria-hidden
    >
      <path fill='currentColor' d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z' />
    </svg>
  );
}

function ServiceIcon({ iconSource }: { iconSource: string }) {
  const iconMap: Record<string, any> = {
    'fa-solid fa-building-user': faBuildingUser,
    'fa-solid fa-handshake-angle': faHandshakeAngle,
    'fa-solid fa-sack-dollar': faSackDollar,
    'fa-solid fa-circle-dollar-to-slot': faCircleDollarToSlot
  };
  return <FontAwesomeIcon icon={iconMap[iconSource] || faBuildingUser} />;
}

function PackageIcon({ type }: { type: string }) {
  if (type === 'starter') {
    return (
      <svg viewBox='0 0 24 24' aria-hidden>
        <g fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
          <circle cx='12' cy='12' r='6' opacity='0.5' />
          <path d='M13 5.5L10.3 10H12l-.7 6.5L14.7 11H13z' />
          <path d='M4.5 6.2l.8.8m13.4 10.8l.8.8m-14.2 4h1.2m12-16h1.2' opacity='0.7' />
        </g>
      </svg>
    );
  }
  if (type === 'compliance') {
    return (
      <svg viewBox='0 0 24 24' aria-hidden>
        <g fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M6 14.2l5.5-3.6 4.8 2.7-2.6.8-.8 2.8z' />
          <circle cx='13.4' cy='10.7' r='0.8' />
          <path d='M8 17.8l-2 1.2.9-2.1' />
          <path d='M4.5 6.3l.8.8m5-1.7l.8.8m8.7 11.4l.8.8m-4.7 1.5l.8.8' opacity='0.7' />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox='0 0 24 24' aria-hidden>
      <g fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M6.2 6.5h7.4v9.8H6.2z' />
        <path d='M8 6.5V5.4h3.8v1.1M8 9.7h3.8M8 12.4h3.8M8 15h2.3' />
        <circle cx='16.9' cy='14.8' r='2.8' />
        <path d='M16.9 14.8v-1.3m0 1.3l1 .5' />
        <path d='M4.6 6.3l.8.8m4.8-1.8l.8.8m9.1 11.7l.8.8m-4.8 1.5l.8.8' opacity='0.7' />
      </g>
    </svg>
  );
}

function getFooterNextButtonLabel(
  topStage: 1 | 2 | 3 | 4,
  leftStep: 1 | 2 | 3 | 4,
  detailStep: 1 | 2
) {
  if (topStage === 1 && leftStep === 4) {
    return 'Move to Details';
  }
  if (topStage === 2 && detailStep === 2) {
    return 'Choose your Packages';
  }
  return 'Next';
}

function NtCustomDxServiceWidget(props: NtCustomDxServiceWidgetProps) {
  const {
    datasource,
    jurisdictionDatasource,
    addonDatasource,
    productDatasource,
    packageDatasource,
    packageBenefitDatasource,
    header = 'Choose your JURISDICTION',
    createCaseClassName = 'AMI-GMS-CLMS-Work-NewEntityOnboarding',
    createCaseFlowType = 'pyStartCase',
    createCaseContainerName = 'primary',
    createCaseOpenViewAfterCreate = true
  } = props;
  const rows = (datasource?.source || []).filter(row => row?.IsActive) as CatalogRow[];
  const jurisdictionRows = (jurisdictionDatasource?.source || []).filter(
    row => row?.Country
  ) as JurisdictionRow[];
  const addOnRowsFromDatasource = (addonDatasource?.source || []) as Array<Record<string, any>>;
  const productRowsFromDatasource = (productDatasource?.source || []).filter(
    row => row?.IsActive !== false
  ) as Array<Record<string, any>>;
  const packageRowsFromDatasource = (packageDatasource?.source || []) as Array<Record<string, any>>;
  const packageBenefitRowsFromDatasource = (packageBenefitDatasource?.source || []) as Array<
    Record<string, any>
  >;

  const [topStage, setTopStage] = useState<1 | 2 | 3 | 4>(1);
  const [leftStep, setLeftStep] = useState<1 | 2 | 3 | 4>(1);
  const [searchCountry, setSearchCountry] = useState('');
  const [searchProduct, setSearchProduct] = useState('');
  const [searchAddOn, setSearchAddOn] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [selectedAddOns, setSelectedAddOns] = useState<Set<string>>(new Set());
  const [navError, setNavError] = useState('');
  const [serviceRowsByCountry, setServiceRowsByCountry] = useState<Array<Record<string, any>>>([]);
  const [jurisdictionDataPageRows, setJurisdictionDataPageRows] = useState<Array<Record<string, any>>>([]);
  const [productRowsByService, setProductRowsByService] = useState<Array<Record<string, any>>>([]);
  const [addOnDataPageRows, setAddOnDataPageRows] = useState<Array<Record<string, any>>>([]);
  const [packageDataPageRows, setPackageDataPageRows] = useState<Array<Record<string, any>>>([]);
  const [packageBenefitDataPageRows, setPackageBenefitDataPageRows] = useState<
    Array<Record<string, any>>
  >([]);
  const [selectedPackageIds, setSelectedPackageIds] = useState<Set<string>>(new Set());
  const [detailStep, setDetailStep] = useState<1 | 2>(1);
  const [personalName, setPersonalName] = useState('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('Code');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [locationCountry, setLocationCountry] = useState('');
  const [serviceFor, setServiceFor] = useState<'Myself' | 'Business' | ''>('');
  const [serviceTimeline, setServiceTimeline] = useState<
    'Immediately' | 'Within a month' | 'Within 2-3 months' | 'Just exploring' | ''
  >('');
  const [businessName, setBusinessName] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [discountCode, setDiscountCode] = useState('CHIKAMSO20-OFF');

  const handleCardNumberChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 16);
    const formattedCardNumber = digitsOnly.match(/.{1,4}/g)?.join('-') ?? '';
    setCardNumber(formattedCardNumber);
  };

  const handleExpiryDateChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 4);
    const month = digitsOnly.slice(0, 2);
    const year = digitsOnly.slice(2, 4);
    const isDeleting = value.length < expiryDate.length;

    if (digitsOnly.length <= 2) {
      setExpiryDate(!isDeleting && digitsOnly.length === 2 ? `${month}/` : month);
      return;
    }
    setExpiryDate(`${month}/${year}`);
  };

  const hasJurisdiction = Boolean(selectedCountry);
  const hasService = Boolean(selectedService);
  const hasSelectedProducts = selectedProducts.size > 0;
  const hasSelectedPackage = selectedPackageIds.size > 0;

  const countries = useMemo(() => {
    const sourceRows =
      jurisdictionDataPageRows.length > 0 ? jurisdictionDataPageRows : jurisdictionRows;
    const byName = new Map<string, { name: string; isMajor: boolean }>();
    sourceRows.forEach(row => {
      const country = String(row.Country || '').trim();
      if (!country || byName.has(country)) {
        return;
      }
      byName.set(country, { name: country, isMajor: Boolean(row.IsMajor) });
    });
    return Array.from(byName.values()).sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    );
  }, [jurisdictionDataPageRows, jurisdictionRows]);

  const majorCountries = useMemo(() => countries.filter(c => c.isMajor), [countries]);
  const filteredCountries = useMemo(() => {
    const search = searchCountry.trim().toLowerCase();
    if (!search) {
      return countries;
    }
    return countries.filter(c => c.name.toLowerCase().includes(search));
  }, [countries, searchCountry]);

  const getDataPageUtils = useCallback(() => {
    const pConnect = props.getPConnect?.() as any;
    if (pConnect?.getDataPageUtils) return pConnect.getDataPageUtils();
    if (pConnect?.PCore?.getDataPageUtils) return pConnect.PCore.getDataPageUtils();
    if ((window as any).PCore?.getDataPageUtils) return (window as any).PCore.getDataPageUtils();
    return null;
  }, [props]);

  useEffect(() => {
    let cancelled = false;
    const loadJurisdictions = async () => {
      if (topStage !== 1 || leftStep !== 1) {
        return;
      }
      const dataPageUtils = getDataPageUtils();
      if (!dataPageUtils?.getDataAsync) {
        setJurisdictionDataPageRows([]);
        return;
      }
      try {
        const context = (props.getPConnect?.() as any)?.getContextName?.() ?? '';
        const response = await dataPageUtils.getDataAsync(
          DATA_PAGE_ACTIVE_COUNTRIES,
          context,
          {},
          { pageNumber: 1, pageSize: 500 },
          { select: [{ field: 'Country' }, { field: 'IsMajor' }] }
        );
        if (!cancelled) {
          setJurisdictionDataPageRows(extractRowsFromResponse(response));
        }
      } catch {
        if (!cancelled) setJurisdictionDataPageRows([]);
      }
    };
    loadJurisdictions();
    return () => {
      cancelled = true;
    };
  }, [topStage, leftStep, getDataPageUtils, props]);

  useEffect(() => {
    let cancelled = false;
    const loadServicesByCountry = async () => {
      if (!selectedCountry) {
        setServiceRowsByCountry([]);
        return;
      }
      const dataPageUtils = getDataPageUtils();
      if (!dataPageUtils?.getDataAsync) {
        setServiceRowsByCountry([]);
        return;
      }
      try {
        const context = (props.getPConnect?.() as any)?.getContextName?.() ?? '';
        const response = await dataPageUtils.getDataAsync(
          DATA_PAGE_SERVICES_BY_COUNTRY,
          context,
          {
            [PARAM_COUNTRY_NAME]: selectedCountry
          },
          { pageNumber: 1, pageSize: 100 },
          { select: [{ field: 'Service' }, { field: 'IconSource' }, { field: 'Country' }] }
        );
        if (!cancelled) {
          setServiceRowsByCountry(extractRowsFromResponse(response));
        }
      } catch {
        if (!cancelled) setServiceRowsByCountry([]);
      }
    };
    loadServicesByCountry();
    return () => {
      cancelled = true;
    };
  }, [selectedCountry, getDataPageUtils, props]);

  useEffect(() => {
    let cancelled = false;
    const loadProductsByService = async () => {
      if (!selectedCountry || !selectedService) {
        setProductRowsByService([]);
        return;
      }
      const dataPageUtils = getDataPageUtils();
      if (!dataPageUtils?.getDataAsync) {
        setProductRowsByService([]);
        return;
      }
      try {
        const context = (props.getPConnect?.() as any)?.getContextName?.() ?? '';
        const response = await dataPageUtils.getDataAsync(
          DATA_PAGE_PRODUCTS_BY_SERVICE,
          context,
          {
            [PARAM_PRODUCT_COUNTRY]: selectedCountry,
            [PARAM_PRODUCT_SERVICE]: selectedService
          },
          { pageNumber: 1, pageSize: 200 },
          {
            select: [
              { field: 'IsActive' },
              { field: 'IconSource' },
              { field: 'Service' },
              { field: 'Product' },
              { field: 'Country' },
              { field: 'PackageType' },
              { field: 'Price' }
            ]
          }
        );
        if (!cancelled) {
          setProductRowsByService(extractRowsFromResponse(response));
        }
      } catch {
        if (!cancelled) setProductRowsByService([]);
      }
    };
    loadProductsByService();
    return () => {
      cancelled = true;
    };
  }, [selectedCountry, selectedService, getDataPageUtils, props]);

  useEffect(() => {
    let cancelled = false;
    const loadAddOnServices = async () => {
      if (topStage !== 1 || leftStep !== 4) {
        return;
      }
      const dataPageUtils = getDataPageUtils();
      if (!dataPageUtils?.getDataAsync) {
        setAddOnDataPageRows([]);
        return;
      }
      try {
        const context = (props.getPConnect?.() as any)?.getContextName?.() ?? '';
        const response = await dataPageUtils.getDataAsync(
          DATA_PAGE_ADD_ON_SERVICES,
          context,
          {},
          { pageNumber: 1, pageSize: 500 },
          { select: [{ field: 'Name' }, { field: 'Country' }, { field: 'Price' }] }
        );
        if (!cancelled) {
          setAddOnDataPageRows(extractRowsFromResponse(response));
        }
      } catch {
        if (!cancelled) setAddOnDataPageRows([]);
      }
    };
    loadAddOnServices();
    return () => {
      cancelled = true;
    };
  }, [topStage, leftStep, getDataPageUtils, props]);

  useEffect(() => {
    let cancelled = false;
    const loadPackageData = async () => {
      if (topStage !== 3) {
        return;
      }
      const dataPageUtils = getDataPageUtils();
      if (!dataPageUtils?.getDataAsync) {
        setPackageDataPageRows([]);
        setPackageBenefitDataPageRows([]);
        return;
      }
      try {
        const context = (props.getPConnect?.() as any)?.getContextName?.() ?? '';
        const [packageResponse, benefitResponse] = await Promise.all([
          dataPageUtils.getDataAsync(
            DATA_PAGE_PACKAGE_LIST,
            context,
            {},
            { pageNumber: 1, pageSize: 200 },
            { select: [{ field: 'Name' }, { field: 'PackageID' }, { field: 'GovtFee' }] }
          ),
          dataPageUtils.getDataAsync(
            DATA_PAGE_PACKAGE_BENEFIT_LIST,
            context,
            {},
            { pageNumber: 1, pageSize: 500 },
            { select: [{ field: 'PackageID' }, { field: 'Description' }] }
          )
        ]);
        if (!cancelled) {
          setPackageDataPageRows(extractRowsFromResponse(packageResponse));
          setPackageBenefitDataPageRows(extractRowsFromResponse(benefitResponse));
        }
      } catch {
        if (!cancelled) {
          setPackageDataPageRows([]);
          setPackageBenefitDataPageRows([]);
        }
      }
    };
    loadPackageData();
    return () => {
      cancelled = true;
    };
  }, [topStage, getDataPageUtils, props]);

  const services = useMemo(() => {
    const byService = new Map<string, { service: string; icon: string }>();
    const hasDatapageRows = serviceRowsByCountry.length > 0;
    if (hasDatapageRows) {
      serviceRowsByCountry.forEach(row => {
        const serviceName = String(row.Service || '').trim();
        if (!serviceName || byService.has(serviceName)) return;
        byService.set(serviceName, {
          service: serviceName,
          icon: String(row.IconSource || 'fa-solid fa-building-user')
        });
      });
    } else {
      rows
        .filter(row => (selectedCountry ? row.Country === selectedCountry : true))
        .forEach(row => {
          if (!byService.has(row.Service)) {
            byService.set(row.Service, { service: row.Service, icon: row.IconSource });
          }
        });
    }
    return Array.from(byService.values());
  }, [rows, selectedCountry, serviceRowsByCountry]);

  const productsByService = useMemo(() => {
    const grouped = new Map<string, string[]>();
    const hasDatapageRows = productRowsByService.length > 0;
    const hasConfiguredProductDatasource = productRowsFromDatasource.length > 0;
    let sourceRows: Array<Record<string, any> | CatalogRow>;
    if (hasDatapageRows) {
      sourceRows = productRowsByService.filter(row => row?.IsActive !== false);
    } else if (hasConfiguredProductDatasource) {
      sourceRows = productRowsFromDatasource;
    } else {
      sourceRows = rows.filter(row => (selectedCountry ? row.Country === selectedCountry : true));
    }
    sourceRows
      .filter(row =>
        selectedCountry ? String(row.Country || '').trim() === selectedCountry : true
      )
      .forEach(row => {
        const serviceName = String(row.Service || '').trim();
        const productName = String(row.Product || '').trim();
        if (!serviceName || !productName) return;
        const list = grouped.get(serviceName) || [];
        if (!list.includes(productName)) {
          list.push(productName);
        }
        grouped.set(serviceName, list);
      });
    return grouped;
  }, [rows, selectedCountry, productRowsByService, productRowsFromDatasource]);

  const filteredProducts = useMemo(() => {
    if (!selectedService) {
      return [];
    }
    const products = productsByService.get(selectedService) || [];
    const search = searchProduct.trim().toLowerCase();
    return search
      ? products.filter(product => product.toLowerCase().includes(search))
      : products;
  }, [productsByService, searchProduct, selectedService]);

  const selectedProductRows = useMemo(() => {
    if (!selectedCountry || !selectedService || selectedProducts.size === 0) {
      return [];
    }
    const hasDatapageRows = productRowsByService.length > 0;
    const hasConfiguredProductDatasource = productRowsFromDatasource.length > 0;
    let sourceRowsRaw: Array<Record<string, any> | CatalogRow>;
    if (hasDatapageRows) {
      sourceRowsRaw = productRowsByService.filter(row => row?.IsActive !== false);
    } else if (hasConfiguredProductDatasource) {
      sourceRowsRaw = productRowsFromDatasource;
    } else {
      sourceRowsRaw = rows;
    }
    const sourceRows = sourceRowsRaw.filter(
      row =>
        String(row.Country || '').trim() === selectedCountry &&
        String(row.Service || '').trim() === selectedService
    );
    return Array.from(selectedProducts)
      .map(product => {
        const productRows = sourceRows.filter(
          row => String(row.Product || '').trim() === product
        );
        if (!productRows.length) {
          return null;
        }
        const service = String(productRows[0].Service || selectedService);
        const byPackage = new Map(
          productRows.map(row => {
            const rowAny = row as Record<string, any>;
            return [
              String(rowAny.PackageType || rowAny['Package Type'] || '').trim(),
              Number(rowAny.Price) || 0
            ] as const;
          })
        );
        return {
          service,
          product,
          starter: byPackage.get('Starter') || 0,
          compliance: byPackage.get('Compliance') || 0,
          fullCompliance: byPackage.get('Full-Compliance') || 0
        };
      })
      .filter(Boolean);
  }, [
    selectedCountry,
    selectedProducts,
    rows,
    selectedService,
    productRowsByService,
    productRowsFromDatasource
  ]);

  const totals = useMemo(
    () =>
      selectedProductRows.reduce(
        (acc, row) => {
          acc.starter += row!.starter;
          acc.compliance += row!.compliance;
          acc.fullCompliance += row!.fullCompliance;
          return acc;
        },
        { starter: 0, compliance: 0, fullCompliance: 0 }
      ),
    [selectedProductRows]
  );

  const addOnDisplayRows = useMemo(() => {
    if (addOnDataPageRows.length > 0) {
      return addOnDataPageRows;
    }
    return addOnRowsFromDatasource;
  }, [addOnDataPageRows, addOnRowsFromDatasource]);

  const addOnEntries = useMemo(
    () =>
      addOnDisplayRows.map((row, index) => ({
        row,
        key: `${String(row.Country ?? '')}::${String(row.Name ?? '')}::${index}`
      })),
    [addOnDisplayRows]
  );

  const filteredAddOns = useMemo(() => {
    const search = searchAddOn.trim().toLowerCase();
    return addOnEntries.filter(({ row }) => {
      if (!search) {
        return true;
      }
      const name = String(row.Name || '').toLowerCase();
      return name.includes(search);
    });
  }, [addOnEntries, searchAddOn]);

  /** Resolved add-on rows from current selection (parallel to selectedProductRows). */
  const selectedAddOnRows = useMemo(
    () =>
      addOnEntries
        .filter(entry => selectedAddOns.has(entry.key))
        .map(entry => ({
          name: String(entry.row.Name || '').trim(),
          country: String(entry.row.Country || '').trim(),
          price: Number(entry.row.Price) || 0
        }))
        .filter(row => row.name),
    [addOnEntries, selectedAddOns]
  );

  const packageRows = useMemo(() => {
    const source = packageDataPageRows.length > 0 ? packageDataPageRows : packageRowsFromDatasource;
    return source
      .map(row => ({
        Name: String(row.Name || '').trim(),
        PackageID: String(row.PackageID || '').trim(),
        GovtFee: Number(row.GovtFee) || 0
      }))
      .filter(row => row.Name && row.PackageID) as PackageRow[];
  }, [packageDataPageRows, packageRowsFromDatasource]);

  const packageBenefitRows = useMemo(() => {
    const source =
      packageBenefitDataPageRows.length > 0
        ? packageBenefitDataPageRows
        : packageBenefitRowsFromDatasource;
    return source
      .map(row => ({
        PackageID: String(row.PackageID || '').trim(),
        Description: String(row.Description || '').trim()
      }))
      .filter(row => row.PackageID && row.Description) as PackageBenefitRow[];
  }, [packageBenefitDataPageRows, packageBenefitRowsFromDatasource]);

  const packageCards = useMemo(() => {
    const baseByName = new Map<string, number>([
      ['starter', totals.starter],
      ['compliance', totals.compliance],
      ['fullcompliance', totals.fullCompliance]
    ]);
    const descriptionByName = new Map<string, string>([
      ['starter', 'Covers everything you need to get your business started.'],
      ['compliance', 'Everything in Starter, is plus.'],
      ['fullcompliance', 'Everything in Compliance, is plus.']
    ]);
    return packageRows.map((row, index) => {
      const normalized = normalizePackageName(row.Name);
      const baseTotal = baseByName.get(normalized) || 0;
      const price = baseTotal + row.GovtFee;
      const oldPrice = price + 18;
      const benefits = packageBenefitRows
        .filter(benefit => benefit.PackageID === row.PackageID)
        .map(benefit => benefit.Description);
      return {
        ...row,
        index,
        normalized,
        price,
        oldPrice,
        shortDescription: descriptionByName.get(normalized) || 'A complete package built for your needs.',
        benefits
      };
    });
  }, [packageRows, packageBenefitRows, totals.starter, totals.compliance, totals.fullCompliance]);

  const selectedPackageCards = useMemo(
    () => packageCards.filter(card => selectedPackageIds.has(card.PackageID)),
    [packageCards, selectedPackageIds]
  );

  const selectedPackageLabel = useMemo(() => {
    if (selectedPackageCards.length === 0) return 'PACKAGE';
    if (selectedPackageCards.length === 1) return selectedPackageCards[0].Name.toUpperCase();
    return `${selectedPackageCards.length} PACKAGES`;
  }, [selectedPackageCards]);

  const selectedPlanPrice = useMemo(
    () => selectedPackageCards.reduce((sum, card) => sum + (Number(card.price) || 0), 0),
    [selectedPackageCards]
  );

  const selectedAddOnTotal = useMemo(
    () => selectedAddOnRows.reduce((sum, row) => sum + row.price, 0),
    [selectedAddOnRows]
  );

  const selectedProductList = useMemo(() => {
    if (selectedProductRows.length > 0) {
      return selectedProductRows
        .map(row => row?.product)
        .filter((product): product is string => Boolean(product));
    }
    return Array.from(selectedProducts);
  }, [selectedProductRows, selectedProducts]);

  const selectedAddOnList = useMemo(
    () => selectedAddOnRows.map(row => row.name),
    [selectedAddOnRows]
  );

  const fixedTax = 10;
  const payableTotal = selectedPlanPrice + selectedAddOnTotal + fixedTax;

  const handlePayAndCreateCase = useCallback(async () => {
    setNavError('');
    if (!cardholderName.trim() || !cardNumber.trim() || !expiryDate.trim() || !cvv.trim()) {
      setNavError('Please complete all mandatory payment details fields.');
      return;
    }

    const selectedPackage = selectedPackageCards[0];
    const selectedPackageType = selectedPackage
      ? normalizePackageName(selectedPackage.Name)
      : '';

    const productsForCase = selectedProductRows.map(row => {
      let price = 0;
      if (selectedPackageType === 'starter') {
        price = row!.starter;
      } else if (selectedPackageType === 'compliance') {
        price = row!.compliance;
      } else if (selectedPackageType === 'fullcompliance') {
        price = row!.fullCompliance;
      }
      return {
        'Product': row!.product,
        'Price': price
      };
    });

    const addOnServicesForCase = selectedAddOnRows.map(row => ({
      'Name': row.name,
      'Country': row.country,
      'Price': row.price
    }));

    const options = {
      flowType: createCaseFlowType,
      containerName: createCaseContainerName,
      openCaseViewAfterCreate: createCaseOpenViewAfterCreate,
      startingFields: {
        'Jurisdiction': selectedCountry,
        'Service': selectedService,
        'Products': productsForCase,
        'AddOnServices': addOnServicesForCase,
        'FullName': personalName.trim(),
        'Email': personalEmail.trim(),
        'Phone': `${phoneCode}${phoneNumber}`.trim(),
        'Country': locationCountry,
        'ServiceType': serviceFor,
        'PlanStartPeriod': serviceTimeline,
        'BusinessName': businessName.trim(),
        'Package': {
          'Name': selectedPackage ? selectedPackage.Name : ''
        },
        'PackageAmount': selectedPlanPrice,
        'AdditionalServices': selectedAddOnTotal,
        'Tax': fixedTax,
        'GrandTotal': payableTotal
      }
    };

    try {
      const pConn = props.getPConnect?.() as any;
      await pConn.getActionsApi().createWork(createCaseClassName, options);
    } catch {
      setNavError('Unable to create case. Please try again.');
    }
  }, [
    props,
    cardholderName,
    cardNumber,
    expiryDate,
    cvv,
    selectedPackageCards,
    selectedProductRows,
    selectedAddOnRows,
    createCaseClassName,
    createCaseFlowType,
    createCaseContainerName,
    createCaseOpenViewAfterCreate,
    selectedCountry,
    selectedService,
    personalName,
    personalEmail,
    phoneCode,
    phoneNumber,
    locationCountry,
    serviceFor,
    serviceTimeline,
    businessName,
    selectedPlanPrice,
    selectedAddOnTotal,
    fixedTax,
    payableTotal
  ]);

  const handleLeftStepClick = useCallback(
    (stepId: 1 | 2 | 3 | 4) => {
      setNavError('');
      if (stepId > 1 && !hasJurisdiction) {
        setNavError('Please select a jurisdiction to access this step.');
        return;
      }
      if (stepId > 2 && !hasService) {
        setNavError('Please select a service to access products.');
        return;
      }
      if (stepId === 4 && !hasSelectedProducts) {
        setNavError('Please select at least one product to access this step.');
        return;
      }
      setTopStage(1);
      setLeftStep(stepId);
    },
    [hasJurisdiction, hasService, hasSelectedProducts]
  );

  const handleFooterNext = useCallback(() => {
    setNavError('');
    if (topStage === 1 && leftStep === 1 && !hasJurisdiction) {
      setNavError('Please select a jurisdiction to continue.');
      return;
    }
    if (topStage === 1 && leftStep === 2 && !hasService) {
      setNavError('Please select a service to continue.');
      return;
    }
    if (topStage === 1 && leftStep === 3 && !hasSelectedProducts) {
      setNavError('Please select at least one product to continue.');
      return;
    }
    if (topStage === 1 && leftStep < 4) {
      setLeftStep((leftStep + 1) as 1 | 2 | 3 | 4);
      return;
    }
    if (topStage === 1 && leftStep === 4) {
      setDetailStep(1);
      setTopStage(2);
      return;
    }
    if (topStage === 2) {
      if (detailStep === 1) {
        if (
          !personalName.trim() ||
          !personalEmail.trim() ||
          !phoneNumber.trim() ||
          !locationCountry ||
          phoneCode === 'Code'
        ) {
          setNavError('Please complete all mandatory personal details fields.');
          return;
        }
        setDetailStep(2);
        return;
      }
      if (!serviceFor || !serviceTimeline || !businessName.trim()) {
        setNavError('Please complete all mandatory business details fields.');
        return;
      }
      setTopStage(3);
      return;
    }
    if (topStage === 3) {
      if (!hasSelectedPackage) {
        setNavError('Please select at least one package to continue.');
        return;
      }
      setTopStage(4);
    }
  }, [
    topStage,
    leftStep,
    hasJurisdiction,
    hasService,
    hasSelectedProducts,
    detailStep,
    personalName,
    personalEmail,
    phoneNumber,
    locationCountry,
    phoneCode,
    serviceFor,
    serviceTimeline,
    businessName,
    hasSelectedPackage
  ]);

  const handleFooterPrevious = useCallback(() => {
    setNavError('');
    if (topStage === 1 && leftStep > 1) {
      setLeftStep((leftStep - 1) as 1 | 2 | 3 | 4);
      return;
    }
    if (topStage === 2) {
      if (detailStep === 2) {
        setDetailStep(1);
        return;
      }
      setTopStage(1);
      setLeftStep(4);
      return;
    }
    if (topStage === 3) {
      setTopStage(2);
      return;
    }
    if (topStage === 4) {
      setTopStage(3);
    }
  }, [topStage, leftStep, detailStep]);

  const renderStage1Jurisdiction = () => (
    <>
          <h3 className='content-heading'>{header}</h3>
          {navError ? (
            <div className='nav-error' role='alert'>
              {navError}
            </div>
          ) : null}
          <div className='search-row'>
            <input
              type='text'
              value={searchCountry}
              onChange={event => setSearchCountry(event.target.value)}
              placeholder='Search countries'
              aria-label='Search country'
            />
            <div className='search-addon'>
              <button type='button' className='search-trigger' aria-label='Search countries'>
                <IconSearch />
              </button>
            </div>
          </div>
          <h4 className='section-label'>Major Countries</h4>
          <div className='country-grid'>
            {majorCountries.map(item => (
              <button
                key={`major-${item.name}`}
                type='button'
                className={`country-btn ${selectedCountry === item.name ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedCountry(item.name);
                  setSelectedService('');
                  setSelectedProducts(new Set());
                  setNavError('');
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
          <h4 className='section-label'>All Countries</h4>
          <div className='country-grid-scroll' role='region' aria-label='All countries scrollable list'>
            <div className='country-grid country-grid--scroll-inner'>
              {filteredCountries.map(item => (
                <button
                  key={`all-${item.name}`}
                  type='button'
                  className={`country-btn ${selectedCountry === item.name ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedCountry(item.name);
                    setSelectedService('');
                    setSelectedProducts(new Set());
                    setNavError('');
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
    </>
  );

  const renderStage1Services = () => (
        <>
          <h3 className='content-heading'>Select your SERVICE</h3>
          {navError ? (
            <div className='nav-error' role='alert'>
              {navError}
            </div>
          ) : null}
          <div className='service-grid'>
            {services.map(item => (
              <button
                key={item.service}
                type='button'
                className={`service-card ${selectedService === item.service ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedService(item.service);
                  setSelectedProducts(new Set());
                  setNavError('');
                }}
              >
                <span className='service-icon'>
                  <ServiceIcon iconSource={item.icon} />
                </span>
                <span className='service-title'>{item.service}</span>
              </button>
            ))}
          </div>
        </>
  );

  const renderStage1Products = () => (
        <>
          <h3 className='content-heading'>Select PRODUCTS</h3>
          {navError ? (
            <div className='nav-error' role='alert'>
              {navError}
            </div>
          ) : null}
          {!selectedService ? (
            <div className='nav-error' role='alert'>
              Please select a service first to view its products.
            </div>
          ) : null}
          <div className='search-row'>
            <input
              type='text'
              value={searchProduct}
              onChange={event => setSearchProduct(event.target.value)}
              placeholder='Search products'
              aria-label='Search products'
            />
            <div className='search-addon'>
              <button type='button' className='search-trigger' aria-label='Search products'>
                <IconSearch />
              </button>
            </div>
          </div>
          {selectedService ? (
            <section>
              <h4 className='section-label'>{selectedService}</h4>
              <div className='country-grid'>
                {filteredProducts.map(product => (
                  <button
                    key={product}
                    type='button'
                    className={`country-btn ${selectedProducts.has(product) ? 'selected' : ''}`}
                    onClick={() => {
                      const next = new Set(selectedProducts);
                      if (next.has(product)) {
                        next.delete(product);
                      } else {
                        next.add(product);
                      }
                      setSelectedProducts(next);
                      setNavError('');
                    }}
                  >
                    {product}
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {selectedProductRows.length ? (
            <div className='product-table-wrap'>
              <table className='product-table'>
                <thead>
                  <tr>
                    <th>{selectedService} Products</th>
                    <th>Starter</th>
                    <th>Compliance</th>
                    <th>Full-Compliance</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProductRows.map(row => (
                    <tr key={`${row!.service}-${row!.product}`}>
                      <td>
                        <div className='table-product'>{row!.product}</div>
                      </td>
                      <td>${row!.starter}</td>
                      <td>${row!.compliance}</td>
                      <td>${row!.fullCompliance}</td>
                    </tr>
                  ))}
                  <tr className='table-total-row'>
                    <td>Total</td>
                    <td>${totals.starter}</td>
                    <td>${totals.compliance}</td>
                    <td>${totals.fullCompliance}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : null}
        </>
  );

  const renderStage1AddOns = () => (
        <>
          <h3 className='content-heading'>Globalization Services</h3>
          <div className='search-row'>
            <input
              type='text'
              value={searchAddOn}
              onChange={event => setSearchAddOn(event.target.value)}
              placeholder='Search'
              aria-label='Search add on services'
            />
            <div className='search-addon'>
              <button type='button' className='search-trigger' aria-label='Search add on services'>
                <IconSearch />
              </button>
            </div>
          </div>

          <div className='addon-scroll-box'>
            <div className='addon-grid' role='list' aria-label='Add on services'>
              {filteredAddOns.map(({ row, key: addOnKey }) => {
                const isSelected = selectedAddOns.has(addOnKey);
                return (
                  <button
                    key={addOnKey}
                    type='button'
                    className={`addon-card ${isSelected ? 'selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      const next = new Set(selectedAddOns);
                      if (next.has(addOnKey)) {
                        next.delete(addOnKey);
                      } else {
                        next.add(addOnKey);
                      }
                      setSelectedAddOns(next);
                    }}
                  >
                    <div className='addon-main'>
                      <div className='addon-title'>{row.Name}</div>
                      <div className='addon-subtitle'>{row.Country}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
  );

  const renderStage2Personal = () => (
          <>
            <h3 className='content-heading'>Personal Details</h3>
            {navError ? (
              <div className='nav-error' role='alert'>
                {navError}
              </div>
            ) : null}
            <div className='details-grid'>
              <label className='details-field'>
                <span className='details-label'>Full Name *</span>
                <input
                  type='text'
                  className='details-input'
                  value={personalName}
                  required
                  onChange={event => setPersonalName(event.target.value)}
                />
              </label>
              <label className='details-field'>
                <span className='details-label'>Email *</span>
                <input
                  type='email'
                  className='details-input'
                  value={personalEmail}
                  required
                  onChange={event => setPersonalEmail(event.target.value)}
                />
              </label>
              <label className='details-field'>
                <span className='details-label'>Phone Number *</span>
                <div className='phone-row'>
                  <select
                    className='details-select details-select--code'
                    value={phoneCode}
                    required
                    onChange={event => setPhoneCode(event.target.value)}
                  >
                    <option value='Code'>Code</option>
                    <option value='+1'>+1</option>
                    <option value='+44'>+44</option>
                    <option value='+61'>+61</option>
                    <option value='+65'>+65</option>
                  </select>
                  <input
                    type='text'
                    className='details-input'
                    value={phoneNumber}
                    required
                    onChange={event => setPhoneNumber(event.target.value)}
                  />
                </div>
              </label>
              <label className='details-field'>
                <span className='details-label'>Where are you located? *</span>
                <select
                  className='details-select'
                  value={locationCountry}
                  required
                  onChange={event => setLocationCountry(event.target.value)}
                >
                  <option value=''>Select Country</option>
                  {countries.map(country => (
                    <option key={`location-${country.name}`} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </>
  );

  const renderStage2Business = () => (
        <>
          <h3 className='content-heading'>Business Details</h3>
          {navError ? (
            <div className='nav-error' role='alert'>
              {navError}
            </div>
          ) : null}
          <div className='business-form'>
            <div className='business-field'>
              <div className='details-label'>I want to avail services for *</div>
              <div className='radio-row'>
                <label className='radio-option'>
                  <input
                    type='radio'
                    name='serviceFor'
                    checked={serviceFor === 'Myself'}
                    required
                    onChange={() => setServiceFor('Myself')}
                  />
                  <span>Myself</span>
                </label>
                <label className='radio-option'>
                  <input
                    type='radio'
                    name='serviceFor'
                    checked={serviceFor === 'Business'}
                    required
                    onChange={() => setServiceFor('Business')}
                  />
                  <span>Business</span>
                </label>
              </div>
            </div>
            <div className='business-field'>
              <div className='details-label'>When do you plan to avail Amicorp services?*</div>
              <div className='radio-row radio-row--wrap'>
                {['Immediately', 'Within a month', 'Within 2-3 months', 'Just exploring'].map(item => (
                  <label className='radio-option' key={item}>
                    <input
                      type='radio'
                      name='serviceTimeline'
                      checked={serviceTimeline === item}
                      required
                      onChange={() =>
                        setServiceTimeline(
                          item as
                            | 'Immediately'
                            | 'Within a month'
                            | 'Within 2-3 months'
                            | 'Just exploring'
                        )
                      }
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
            <label className='details-field details-field--full'>
              <span className='details-label'>What is your business name? *</span>
              <input
                type='text'
                className='details-input'
                value={businessName}
                required
                onChange={event => setBusinessName(event.target.value)}
              />
            </label>
          </div>
        </>
  );

  const renderStage3Packages = () => (
    <>
      <h3 className='content-heading'>Packages</h3>
      {navError ? (
        <div className='nav-error' role='alert'>
          {navError}
        </div>
      ) : null}
      <div className='package-grid' role='list' aria-label='Available packages'>
        {packageCards.map(card => {
          const cardKey = `${card.PackageID}::${card.index}`;
          const selected = selectedPackageIds.has(card.PackageID);
          const showRegistration = card.index !== 0;
          return (
            <article
              key={cardKey}
              className={`package-card package-card--${card.normalized} ${selected ? 'selected' : ''}`}
              role='listitem'
              aria-selected={selected}
            >
              <div className='package-card-head'>
                {showRegistration ? <div className='package-ribbon'>Free Registration</div> : null}
                <div className='package-icon' aria-hidden>
                  <PackageIcon type={card.normalized} />
                </div>
                <h4 className='package-name'>{card.Name}</h4>
                <div className='package-cycle'>Billed annually.</div>
                <div className='package-price'>${card.price}</div>
                <div className='package-old-price'>${card.oldPrice}</div>
                <div className='package-fee'>Including ${card.GovtFee} govt fees</div>
              </div>
              <div className='package-card-body'>
                <p className='package-short'>{card.shortDescription}</p>
                <ul className='package-benefits'>
                  {card.benefits.map(benefit => (
                    <li key={`${card.PackageID}-${benefit}`}>
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        className='package-benefit-icon'
                        aria-hidden
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type='button'
                  className='package-buy'
                  onClick={() => {
                    const next = new Set<string>();
                    if (!selectedPackageIds.has(card.PackageID)) {
                      next.add(card.PackageID);
                    }
                    setSelectedPackageIds(next);
                    setNavError('');
                  }}
                >
                  BUY NOW
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );

  const renderStage4Payment = () => (
    <div className='payment-panel'>
      <h3 className='payment-title'>Let&apos;s make Payment</h3>
      <div className='payment-form-grid'>
        <label className='payment-field payment-field--half'>
          <span className='payment-label'>
            Cardholder&apos;s Name <span className='payment-required'>*</span>
          </span>
          <input
            type='text'
            value={cardholderName}
            onChange={event => setCardholderName(event.target.value)}
            placeholder={personalName ? personalName.toUpperCase() : 'Enter cardholder name'}
            className='payment-input'
          />
        </label>
        <label className='payment-field payment-field--half'>
          <span className='payment-label'>
            Card Number <span className='payment-required'>*</span>
          </span>
          <div className='payment-card-input-wrap'>
            <div className='payment-card-icons' aria-hidden>
              <span className='payment-card-badge payment-card-badge--visa'>VISA</span>
              <span className='payment-card-badge payment-card-badge--mastercard' />
              <span className='payment-card-badge payment-card-badge--rupay'>RuPay</span>
            </div>
            <input
              type='text'
              value={cardNumber}
              onChange={event => handleCardNumberChange(event.target.value)}
              placeholder='3838-8383-8383-8383'
              className='payment-input payment-input--card'
              inputMode='numeric'
              maxLength={19}
            />
          </div>
        </label>
        <label className='payment-field'>
          <span className='payment-label'>
            Expiry Date <span className='payment-required'>*</span>
          </span>
          <input
            type='text'
            value={expiryDate}
            onChange={event => handleExpiryDateChange(event.target.value)}
            placeholder='MM/DD'
            className='payment-input'
            inputMode='numeric'
            maxLength={5}
          />
        </label>
        <label className='payment-field'>
          <span className='payment-label'>
            CVV <span className='payment-required'>*</span>
          </span>
          <input
            type='password'
            value={cvv}
            onChange={event => setCvv(event.target.value)}
            placeholder='986'
            className='payment-input'
          />
        </label>
        <label className='payment-field payment-field--half'>
          <span className='payment-label'>Discount Code</span>
          <div className='payment-discount-row'>
            <input
              type='text'
              value={discountCode}
              onChange={event => setDiscountCode(event.target.value)}
              className='payment-input'
            />
            <button type='button' className='payment-apply-btn'>APPLY</button>
          </div>
        </label>
      </div>
      <div className='payment-actions'>
        <button type='button' className='btn-prev' onClick={handleFooterPrevious}>
          Previous
        </button>
        <button type='button' className='btn-next' onClick={handlePayAndCreateCase}>
          PAY
        </button>
      </div>
    </div>
  );

  const renderMainContent = () => {
    if (topStage === 1 && leftStep === 1) {
      return renderStage1Jurisdiction();
    }
    if (topStage === 1 && leftStep === 2) {
      return renderStage1Services();
    }
    if (topStage === 1 && leftStep === 3) {
      return renderStage1Products();
    }
    if (topStage === 1 && leftStep === 4) {
      return renderStage1AddOns();
    }
    if (topStage === 2 && detailStep === 1) {
      return renderStage2Personal();
    }
    if (topStage === 2) {
      return renderStage2Business();
    }
    if (topStage === 3) {
      return renderStage3Packages();
    }
    return renderStage4Payment();
  };

  return (
    <StyledNtCustomDxServiceWidgetWrapper>
      <div className='case-card'>
        <div className='portal-tabs' role='tablist' aria-label='Portal actions'>
          <div className='portal-tab-group is-active'>
            <button
              type='button'
              role='tab'
              aria-selected
              className='portal-tab portal-tab--started is-selected'
            >
              GET STARTED
            </button>
            <span className='portal-tab-caret' aria-hidden />
          </div>
          <button
            type='button'
            role='tab'
            aria-selected={false}
            className='portal-tab portal-tab--callback'
          >
            REQUEST CALLBACK
          </button>
        </div>

        <div className='stage-row'>
          <div className='stage-box'>
            <nav className='top-stepper' aria-label='Checkout stages'>
              {TOP_STAGES.map((stage, index) => (
                <div key={stage.id} className='top-stepper-segment'>
                  <button
                    type='button'
                    className={`top-stepper-node ${topStage === stage.id ? 'active' : ''} ${topStage > stage.id ? 'complete' : ''}`}
                    disabled
                    aria-current={topStage === stage.id ? 'step' : undefined}
                  >
                    <span className='top-stepper-circle'>{stage.id}</span>
                    <span className='top-stepper-label'>{stage.label}</span>
                  </button>
                  {index < TOP_STAGES.length - 1 ? <div className='top-stepper-line' aria-hidden /> : null}
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className={`layout ${topStage === 4 ? 'layout--payment' : ''}`}>
          {topStage === 4 ? (
            <aside className='payment-summary' aria-label='Payment summary'>
              <div className='payment-summary-row'>
                <div className='payment-summary-label'>
                  <div>{selectedPackageLabel}</div>
                  <div className='payment-summary-sub'>ANNUALY</div>
                </div>
                <div className='payment-summary-value'>${selectedPlanPrice.toFixed(2)}</div>
              </div>
              <div className='payment-summary-products'>
                <div className='payment-summary-products-title'>Selected Products</div>
                {selectedProductList.length ? (
                  <ul className='payment-summary-products-list'>
                    {selectedProductList.map(product => (
                      <li key={product} className='payment-summary-products-item'>
                        {product}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className='payment-summary-products-empty'>No products selected.</div>
                )}
              </div>
              <div className='payment-summary-row'>
                <div className='payment-summary-label'>Additional Services</div>
                <div className='payment-summary-value'>${selectedAddOnTotal.toFixed(2)}</div>
              </div>
              <div className='payment-summary-products'>
                <div className='payment-summary-products-title'>Selected Additional Services</div>
                {selectedAddOnList.length ? (
                  <ul className='payment-summary-products-list'>
                    {selectedAddOnList.map(service => (
                      <li key={service} className='payment-summary-products-item'>
                        {service}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className='payment-summary-products-empty'>No additional services selected.</div>
                )}
              </div>
              <div className='payment-summary-row'>
                <div className='payment-summary-label'>Tax</div>
                <div className='payment-summary-value'>${fixedTax.toFixed(2)}</div>
              </div>
              <div className='payment-summary-divider' />
              <div className='payment-summary-row payment-summary-row--total'>
                <div className='payment-summary-label'>You&apos;re Pay</div>
                <div className='payment-summary-value'>${payableTotal.toFixed(2)}</div>
              </div>
            </aside>
          ) : (
            <aside className='left-nav' aria-label='Service steps'>
              {topStage === 3 ? (
                <div className='package-side-card'>
                  <div className='package-side-icon' aria-hidden>
                    <IconCheck />
                  </div>
                  <div className='package-side-text'>
                    <div className='package-side-title'>Current Packages</div>
                    <div className='package-side-subtitle'>Pick your packages available.</div>
                  </div>
                  <div className='package-side-dots' aria-hidden />
                </div>
              ) : (
                <ul className='left-nav-list'>
                  {(topStage === 2 ? DETAIL_STEPS : LEFT_STEPS).map((step, index, arr) => {
                    const isDetails = topStage === 2;
                    const isActive = isDetails ? detailStep === step.id : leftStep === step.id;
                    const isComplete = isDetails ? detailStep > step.id : leftStep > step.id;
                    return (
                      <li key={step.id} className='left-nav-row'>
                        <button
                          type='button'
                          className={`left-nav-item ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''}`}
                          onClick={() => handleLeftStepClick(step.id)}
                          aria-current={isActive ? 'step' : undefined}
                        >
                          <span className='left-nav-rail'>
                            {isActive ? (
                              <span className='left-nav-marker left-nav-marker--square'>
                                <IconCheck />
                              </span>
                            ) : null}
                            {!isActive && isComplete ? (
                              <span className='left-nav-marker left-nav-marker--circle left-nav-marker--done'>
                                <IconCheck small />
                              </span>
                            ) : null}
                            {!isActive && !isComplete ? (
                              <span className='left-nav-marker left-nav-marker--circle left-nav-marker--pending' />
                            ) : null}
                            {index < arr.length - 1 ? (
                              <span className={`left-nav-connector ${isComplete ? 'is-blue' : ''}`} />
                            ) : null}
                          </span>
                          <span className='left-nav-text'>
                            <span className='left-nav-title'>{step.title}</span>
                            <span className='left-nav-subtitle'>{step.subtitle}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </aside>
          )}

          <div className='main-column'>
            <section className='content'>{renderMainContent()}</section>
            {topStage !== 4 ? (
              <footer className='content-footer'>
                {(topStage !== 1 || leftStep !== 1) && (
                  <button type='button' className='btn-prev' onClick={handleFooterPrevious}>
                    Previous
                  </button>
                )}
                <button
                  type='button'
                  className='btn-next'
                  onClick={handleFooterNext}
                >
                  {getFooterNextButtonLabel(topStage, leftStep, detailStep)}
                </button>
              </footer>
            ) : null}
          </div>
        </div>
      </div>
    </StyledNtCustomDxServiceWidgetWrapper>
  );
}

export default withConfiguration(NtCustomDxServiceWidget);
