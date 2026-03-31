import styled, { css } from 'styled-components';

const primaryBlue = '#1a2b4c';
const stageInactiveCircle = '#8b96a8';
const stageLineGrey = '#b8c4d4';
const panelGrey = '#e8edf3';
const textBlack = '#111827';
const textGray = '#6b7280';
const chipBg = '#eceff2';
const chipBorder = '#d1d5db';
const redCta = '#d32f2f';
const callbackGray = '#8d9aa8';
const errorBg = '#fef2f2';
const errorText = '#b42318';
const nextBtn = '#1a2b4c';
const caseInlinePad = '24px';
const hoverOrange = '#f97316';

export default styled.div(() => {
  return css`
    margin: 0;
    width: 100%;
    box-sizing: border-box;
    color: ${textBlack};
    font-family: 'Open Sans', 'Segoe UI', Arial, sans-serif;

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .case-card {
      background: #fff;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      box-shadow:
        0 4px 24px rgba(17, 24, 39, 0.06),
        0 1px 3px rgba(17, 24, 39, 0.04);
      overflow: hidden;
    }

    .portal-tabs {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 14px 18px;
      padding: 22px 24px 8px;
      background: #fff;
    }

    .portal-tab-group {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .portal-tab {
      border: none;
      cursor: pointer;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.06em;
      padding: 13px 36px;
      border-radius: 10px;
      color: #fff;
      min-width: 210px;
      white-space: nowrap;
      text-align: center;
    }

    .portal-tab--started {
      background: ${redCta};
    }

    .portal-tab--callback {
      background: ${callbackGray};
    }

    .portal-tab-caret {
      width: 0;
      height: 0;
      margin-top: 6px;
      border-left: 9px solid transparent;
      border-right: 9px solid transparent;
      border-top: 10px solid ${redCta};
    }

    .stage-row {
      padding: 0 ${caseInlinePad};
      margin-bottom: 12px;
      background: #fff;
    }

    .stage-box {
      background: ${panelGrey};
      border: 1px solid #dce3ec;
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      justify-content: center;
    }

    .top-stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 70%;
      margin: 0 auto;
    }

    .top-stepper-segment {
      display: flex;
      align-items: center;
      flex: 1;
    }

    .top-stepper-segment:last-child {
      flex: 0 0 auto;
    }

    .top-stepper-node {
      display: flex;
      align-items: center;
      gap: 8px;
      border: none;
      background: transparent;
      cursor: default;
      padding: 2px 4px;
      font: inherit;
      white-space: nowrap;
    }

    .top-stepper-circle {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 600;
      background: ${stageInactiveCircle};
      color: #fff;
    }

    .top-stepper-node.active .top-stepper-circle,
    .top-stepper-node.complete .top-stepper-circle {
      background: ${primaryBlue};
    }

    .top-stepper-label {
      font-size: 15px;
      font-weight: 600;
      color: ${textGray};
    }

    .top-stepper-node.active .top-stepper-label {
      color: ${primaryBlue};
      font-weight: 700;
    }

    .top-stepper-line {
      flex: 1;
      height: 4px;
      background: ${stageLineGrey};
      margin: 0 8px;
      border-radius: 2px;
    }

    .layout {
      display: grid;
      grid-template-columns: minmax(260px, 320px) 1fr;
      gap: 0 20px;
      min-height: 480px;
      padding: 0 ${caseInlinePad} 20px;
      background: #fff;
    }

    .left-nav {
      background-color: ${panelGrey};
      background-image: radial-gradient(circle, #cfd8e3 1px, transparent 1px);
      background-size: 12px 12px;
      padding: 24px 18px 26px 20px;
      border: 1px solid #dce3ec;
      border-radius: 8px;
      align-self: start;
    }

    .left-nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .left-nav-item {
      display: flex;
      width: 100%;
      border: none;
      background: transparent;
      cursor: pointer;
      padding: 0 0 18px 0;
      gap: 14px;
      text-align: left;
    }

    .left-nav-row:last-child .left-nav-item {
      padding-bottom: 0;
    }

    .left-nav-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 26px;
    }

    .left-nav-marker {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }

    .left-nav-marker--square {
      width: 22px;
      height: 22px;
      border-radius: 5px;
      background: ${primaryBlue};
      border: 2px solid ${primaryBlue};
    }

    .left-nav-marker--circle {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid ${primaryBlue};
    }

    .left-nav-marker--done {
      background: ${primaryBlue};
    }

    .left-nav-marker--pending {
      background: #fff;
      border-color: #c5cdd8;
    }

    .left-nav-connector {
      width: 2px;
      flex: 1;
      min-height: 14px;
      background: #c5cdd8;
      margin: 4px 0 0;
      border-radius: 2px;
    }

    .left-nav-connector.is-blue {
      background: ${primaryBlue};
    }

    .left-nav-title {
      display: block;
      font-size: 19px;
      font-weight: 600;
      color: ${primaryBlue};
    }

    .left-nav-subtitle {
      display: block;
      font-size: 12px;
      color: ${textGray};
      line-height: 1.4;
    }

    .main-column {
      display: flex;
      flex-direction: column;
    }

    .content {
      flex: 1;
      padding: 4px 0 20px;
    }

    .content-heading {
      margin: 0 0 20px;
      font-size: 18px;
      font-weight: 500;
      color: ${primaryBlue};
    }

    .section-label {
      margin: 20px 0 12px;
      font-size: 16px;
      font-weight: 600;
      color: ${primaryBlue};
    }

    .nav-error {
      background: ${errorBg};
      color: ${errorText};
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 16px;
      border: 1px solid #fecaca;
    }

    .search-row {
      display: flex;
      align-items: center;
      border: 1px solid ${chipBorder};
      border-radius: 6px;
      background: #fff;
      padding-right: 8px;
      gap: 4px;
    }

    .search-row input {
      flex: 1;
      padding: 12px 16px;
      border: 0;
      font-size: 10px;
      outline: none;
      min-width: 0;
    }

    .search-row input::placeholder {
      font-size: 12px;
    }

    .search-addon {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
      border: 2px solid ${primaryBlue};
      border-radius: 5px;
      background: #fff;
    }

    .search-trigger {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px 12px;
      border: none;
      background: transparent;
      color: ${primaryBlue};
      cursor: pointer;
    }

    .country-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 11px;
    }

    .country-grid-scroll {
      max-height: 280px;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 4px 6px 8px 2px;
      border: none;
      border-radius: 8px;
      background: transparent;
    }

    .country-btn {
      border: none;
      background: ${chipBg};
      color: ${textBlack};
      border-radius: 5px;
      padding: 10px 16px;
      font-size: 17px;
      font-weight: 600;
      cursor: pointer;
      transition: color 0.15s ease;
    }

    .country-btn.selected {
      border: 2px solid ${hoverOrange};
      background: #fff;
      padding: 9px 15px;
      color: ${hoverOrange};
    }

    .country-btn:hover {
      color: ${hoverOrange};
    }

    .service-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
    }

    .service-card {
      border: 1px solid #e0e6ee;
      border-radius: 8px;
      background: #fff;
      padding: 18px 20px;
      display: flex;
      align-items: center;
      gap: 14px;
      cursor: pointer;
      text-align: left;
      transition: color 0.15s ease;
    }

    .service-card.selected {
      border-color: #d32f2f;
      box-shadow: 0 0 0 1px #fca5a5 inset;
    }

    .service-card:hover {
      background: #eceff2;
    }

    .service-icon {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: #eef1f5;
      color: #6b7280;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      flex-shrink: 0;
    }

    .service-icon svg {
      display: block;
    }

    .service-title {
      font-size: 18px;
      line-height: 1.2;
      color: #4b5563;
    }

    .service-card.selected .service-title {
      color: ${hoverOrange};
    }

    .service-card.selected .service-icon {
      color: ${hoverOrange};
    }

    .addon-grid {
      margin-top: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 18px 18px;
      align-content: flex-start;
    }

    .addon-scroll-box {
      width: 100%;
      max-width: 100%;
      height: 270px;
      margin-top: 12px;
      overflow-y: auto;
      overflow-x: hidden;
      background: transparent;
      border: none;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    .addon-scroll-box::-webkit-scrollbar {
      width: 0;
      height: 0;
      display: none;
    }

    .addon-card {
      background: #ffffff;
      border: 1px solid #d8dde5;
      border-radius: 4px;
      padding: 14px;
      width: max-content;
      max-width: 100%;
      display: inline-flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: flex-start;
      cursor: pointer;
      box-shadow: none;
      transition: border-color 0.12s ease;
    }

    .addon-main {
      min-width: 0;
      width: auto;
      max-width: 100%;
      text-align: right;
    }

    .addon-title {
      font-size: 14px;
      font-weight: 600;
      color: #4b5563;
      line-height: 1.2;
      text-align: right;
    }

    .addon-subtitle {
      margin-top: 4px;
      font-size: 12px;
      color: #8b93a3;
      line-height: 1.2;
      text-align: right;
    }

    .addon-card:hover {
      background: #eceff2;
      border-color: #c5cdd8;
    }

    .addon-card.selected {
      border-color: ${hoverOrange};
      box-shadow: 0 0 0 1px rgba(249, 115, 22, 0.18);
    }

    .addon-card.selected .addon-title {
      color: ${hoverOrange};
    }

    .product-table-wrap {
      margin-top: 16px;
      border-radius: 8px;
      border: 1px solid #d9deea;
      overflow: hidden;
    }

    .product-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 18px;
    }

    .product-table thead th {
      background: #4a4f76;
      color: #fff;
      text-align: left;
      padding: 10px 12px;
      font-weight: 600;
      font-size: 18px;
    }

    .product-table tbody td {
      border-top: 1px solid #eceff5;
      padding: 10px 12px;
      color: #111827;
    }

    .product-table thead th:first-child,
    .product-table tbody td:first-child {
      width: 38%;
      min-width: 260px;
    }

    .table-product {
      font-size: 18px;
      font-weight: 500;
    }

    .table-total-row td {
      font-weight: 600;
      background: #f3f5fa;
    }

    .package-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 14px;
      align-items: start;
    }

    .package-card {
      border: 1px solid #d9dfeb;
      border-radius: 8px;
      overflow: hidden;
      background: #fff;
      display: flex;
      flex-direction: column;
      min-height: 600px;
    }

    .package-card.selected {
      border-color: ${hoverOrange};
      box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15);
    }

    .package-card-head {
      background: #f6f7ff;
      padding: 10px 14px 10px;
      text-align: center;
      min-height: 232px;
      position: relative;
    }

    .package-ribbon {
      background: #2563eb;
      color: #fff;
      font-size: 14px;
      font-weight: 700;
      border-radius: 8px 8px 0 0;
      padding: 9px 10px;
      margin: -10px -14px 8px;
      line-height: 1;
    }

    .package-card--fullcompliance .package-ribbon {
      background: #ef4444;
    }

    .package-card--starter .package-card-head::before {
      content: '';
      display: block;
      height: 32px;
      margin: -10px -14px 8px;
    }

    .package-icon {
      width: 72px;
      height: 72px;
      margin-bottom: 8px;
      color: #7c84a5;
      margin-left: auto;
      margin-right: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .package-icon svg {
      width: 72px;
      height: 72px;
      display: block;
    }

    .package-name {
      margin: 0;
      font-size: 19px;
      line-height: 1;
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: 0.02em;
    }

    .package-cycle {
      margin-top: 6px;
      color: #586174;
      font-size: 15px;
    }

    .package-price {
      margin-top: 8px;
      font-size: 50px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1;
    }

    .package-old-price {
      margin-top: 4px;
      color: #94a3b8;
      font-size: 20px;
      text-decoration: line-through;
    }

    .package-fee {
      margin-top: 4px;
      color: #475569;
      font-size: 14px;
    }

    .package-card-body {
      padding: 12px 14px 14px;
      display: grid;
      grid-template-rows: auto 1fr auto;
      gap: 12px;
      flex: 1;
    }

    .package-short {
      margin: 0;
      color: #1f2937;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.3;
      min-height: 56px;
    }

    .package-benefits {
      margin: 0;
      padding: 0;
      list-style: none;
      color: #334155;
      font-size: 17px;
      display: grid;
      gap: 14px;
      align-content: start;
      flex: 1;
    }

    .package-benefits li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      line-height: 1.45;
    }

    .package-benefit-icon {
      color: #22c55e;
      width: 1.15em;
      height: 1.15em;
      margin-top: 2px;
      flex: 0 0 auto;
    }

    .package-buy {
      align-self: stretch;
      border: 1px solid #1f2937;
      border-radius: 7px;
      background: #fff;
      color: #111827;
      font-size: 16px;
      font-weight: 700;
      padding: 9px 12px;
      cursor: pointer;
      text-transform: uppercase;
      margin-top: auto;
      white-space: nowrap;
    }

    .package-card--starter .package-card-head {
      background: #f6f5fe;
    }

    .package-card--compliance .package-card-head {
      background: #dbeafe;
    }

    .package-card--fullcompliance .package-card-head {
      background: #fff4f4;
    }

    .package-card--starter .package-icon {
      color: #8e85a9;
    }

    .package-card--compliance .package-icon {
      color: #5f8ed8;
    }

    .package-card--fullcompliance .package-icon {
      color: #d66a86;
    }

    .package-buy:hover {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
    }

    .package-card.selected .package-buy {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
    }

    .package-side-card {
      position: relative;
      background: #dfe5ed;
      border: 1px solid #d0d8e3;
      border-radius: 8px;
      min-height: 360px;
      padding: 18px 18px 16px;
      overflow: hidden;
    }

    .package-side-icon {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      background: #3e547a;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      vertical-align: top;
    }

    .package-side-text {
      display: inline-block;
      vertical-align: top;
      max-width: calc(100% - 64px);
    }

    .package-side-title {
      color: #1a2159;
      font-size: 18px;
      font-weight: 700;
      line-height: 1.2;
      white-space: nowrap;
    }

    .package-side-subtitle {
      margin-top: 4px;
      color: #59638f;
      font-size: 12px;
      line-height: 1.3;
    }

    .package-side-dots {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 130px;
      opacity: 0.45;
      background-image: radial-gradient(circle, #9fb0c7 3px, transparent 3px);
      background-size: 30px 30px;
      background-position: 0 8px;
    }

    .sample-screen {
      font-size: 15px;
      color: ${textGray};
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px 14px;
      align-items: start;
    }

    .details-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    .details-field--full {
      width: 100%;
    }

    .details-label {
      font-size: 16px;
      line-height: 1.2;
      color: #0f172a;
      font-weight: 500;
    }

    .details-input,
    .details-select {
      width: 100%;
      min-height: 44px;
      border: 1px solid #d8dee9;
      border-radius: 4px;
      background: #fff;
      padding: 9px 12px;
      font-size: 14px;
      color: #111827;
      outline: none;
    }

    .details-input:focus,
    .details-select:focus {
      border-color: ${primaryBlue};
      box-shadow: 0 0 0 1px rgba(26, 43, 76, 0.2);
    }

    .phone-row {
      display: grid;
      grid-template-columns: 112px 1fr;
      gap: 8px;
      align-items: center;
    }

    .details-select--code {
      padding-right: 24px;
    }

    .business-form {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .business-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    /* Match Stage 1: .section-label (16px/600/blue), .country-btn (17px/600) */
    .business-form .details-label {
      font-size: 17px;
      font-weight: 600;
      color: ${primaryBlue};
    }

    .business-form .details-input {
      font-size: 17px;
      min-height: 48px;
      padding: 11px 14px;
    }

    .radio-row {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .radio-row--wrap {
      flex-wrap: wrap;
      gap: 12px 14px;
    }

    .business-form .radio-option {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: #111827;
      font-size: 17px;
      font-weight: 400;
      line-height: 1.25;
      cursor: pointer;
    }

    .radio-option {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #111827;
      font-size: 14px;
      line-height: 1.2;
      cursor: pointer;
    }

    .radio-option input {
      accent-color: #0a74bd;
      cursor: pointer;
    }

    .business-form .radio-option input {
      width: 18px;
      height: 18px;
    }

    .layout--payment {
      grid-template-columns: 560px 1fr;
      gap: 0 14px;
    }

    .payment-summary {
      border: 1px solid #e4e9f0;
      border-radius: 4px;
      background: #f3f7fc;
      padding: 18px 18px 20px;
      min-height: 360px;
      align-self: start;
    }

    .payment-summary-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    .payment-summary-label {
      color: #122055;
      font-size: 17px;
      font-weight: 700;
      line-height: 1.2;
    }

    .payment-summary-sub {
      margin-top: 2px;
      font-size: 12px;
      font-weight: 400;
      line-height: 1.2;
      color: #64748b;
      letter-spacing: 0.01em;
    }

    .payment-summary-value {
      color: #122055;
      font-size: 17px;
      font-weight: 700;
      line-height: 1.2;
      white-space: nowrap;
    }

    .payment-summary-divider {
      border-top: 1px solid #dce3ec;
      margin: 8px 0 14px;
    }

    .payment-summary-row--total {
      margin-bottom: 0;
    }

    .payment-summary-products {
      margin: -4px 0 14px;
      padding: 10px 12px;
      border: 1px solid #dbe5f1;
      border-radius: 4px;
      background: #fff;
    }

    .payment-summary-products-title {
      color: #122055;
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .payment-summary-products-list {
      margin: 0;
      padding-left: 18px;
      max-height: 140px;
      overflow: auto;
    }

    .payment-summary-products-item {
      color: #1f2937;
      font-size: 15px;
      line-height: 1.5;
      margin: 0 0 2px;
    }

    .payment-summary-products-empty {
      color: #64748b;
      font-size: 13px;
      line-height: 1.4;
    }

    .payment-panel {
      border-top: 1px solid #edf2f7;
      padding-top: 14px;
    }

    .payment-title {
      margin: 0 0 20px;
      color: ${primaryBlue};
      font-size: 18px;
      font-weight: 500;
      line-height: 1.2;
    }

    .payment-form-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      align-items: end;
    }

    .payment-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      grid-column: span 1;
    }

    .payment-field--half {
      grid-column: span 2;
    }

    .payment-label {
      color: #0f172a;
      font-size: 16px;
      font-weight: 500;
      line-height: 1.2;
    }

    .payment-required {
      color: #ef4444;
    }

    .payment-input {
      width: 100%;
      min-height: 44px;
      border: 1px solid #d8dee9;
      border-radius: 4px;
      background: #fff;
      padding: 9px 12px;
      font-size: 14px;
      color: #111827;
      outline: none;
    }

    .payment-input:focus {
      border-color: ${primaryBlue};
      box-shadow: 0 0 0 1px rgba(26, 43, 76, 0.2);
    }

    .payment-card-input-wrap {
      position: relative;
    }

    .payment-card-icons {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      gap: 6px;
      justify-content: flex-end;
      z-index: 1;
      pointer-events: none;
    }

    .payment-card-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 16px;
      border-radius: 3px;
      font-size: 9px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.2px;
      border: 1px solid #d1d5db;
      background: #fff;
      color: #111827;
      white-space: nowrap;
    }

    .payment-card-badge--visa {
      min-width: 32px;
      color: #1a1f71;
    }

    .payment-card-badge--mastercard {
      width: 18px;
      min-width: 18px;
      border: none;
      background:
        radial-gradient(circle at 38% 50%, #f59e0b 0 49%, transparent 50%),
        radial-gradient(circle at 62% 50%, #ef4444 0 49%, transparent 50%);
    }

    .payment-card-badge--rupay {
      min-width: 38px;
      border: none;
      color: #fff;
      background: linear-gradient(90deg, #2563eb 0%, #16a34a 56%, #f97316 100%);
    }

    .payment-input--card {
      padding-right: 112px;
    }

    .payment-discount-row {
      position: relative;
    }

    .payment-apply-btn {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      border: none;
      background: transparent;
      color: #1d4ed8;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      padding: 0;
      min-height: auto;
    }

    .payment-actions {
      margin-top: 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .payment-actions .btn-prev {
      margin-right: 0;
      min-width: 112px;
    }

    .payment-actions .btn-next {
      min-width: 96px;
      padding-inline: 22px;
    }

    .content-footer {
      padding-top: 16px;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: auto;
    }

    .btn-prev {
      margin-right: auto;
      background: #fff;
      color: #6b7280;
      border: 1px solid #cbd5e1;
      border-radius: 3px;
      padding: 11px 30px;
      font-size: 14px;
      cursor: pointer;
    }

    .btn-next {
      background: ${nextBtn};
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 11px 30px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-prev:hover {
      border-color: #94a3b8;
      color: #4b5563;
    }

    .btn-next:hover:not(:disabled) {
      background: #142340;
    }

    .btn-next:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  `;
});
