(self.webpackChunkamicorpcomponentwidget=self.webpackChunkamicorpcomponentwidget||[]).push([[79473097],{8:(e,a,t)=>{"use strict";t.r(a),t.d(a,{default:()=>D});var r=t(594),i=t(388),s=t(337),n=t(188),l=(t(957),t(267));const o="#1a2b4c",c="#e8edf3",d="#111827",p="#6b7280",m="#d32f2f",u="24px",x="#f97316",g=l.Ay.div(()=>l.AH`
    margin: 0;
    width: 100%;
    box-sizing: border-box;
    color: ${d};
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
      background: ${m};
    }

    .portal-tab--callback {
      background: ${"#8d9aa8"};
    }

    .portal-tab-caret {
      width: 0;
      height: 0;
      margin-top: 6px;
      border-left: 9px solid transparent;
      border-right: 9px solid transparent;
      border-top: 10px solid ${m};
    }

    .stage-row {
      padding: 0 ${u};
      margin-bottom: 12px;
      background: #fff;
    }

    .stage-box {
      background: ${c};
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
      background: ${"#8b96a8"};
      color: #fff;
    }

    .top-stepper-node.active .top-stepper-circle,
    .top-stepper-node.complete .top-stepper-circle {
      background: ${o};
    }

    .top-stepper-label {
      font-size: 15px;
      font-weight: 600;
      color: ${p};
    }

    .top-stepper-node.active .top-stepper-label {
      color: ${o};
      font-weight: 700;
    }

    .top-stepper-line {
      flex: 1;
      height: 4px;
      background: ${"#b8c4d4"};
      margin: 0 8px;
      border-radius: 2px;
    }

    .layout {
      display: grid;
      grid-template-columns: minmax(260px, 320px) 1fr;
      gap: 0 20px;
      min-height: 480px;
      padding: 0 ${u} 20px;
      background: #fff;
    }

    .left-nav {
      background-color: ${c};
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
      background: ${o};
      border: 2px solid ${o};
    }

    .left-nav-marker--circle {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid ${o};
    }

    .left-nav-marker--done {
      background: ${o};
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
      background: ${o};
    }

    .left-nav-title {
      display: block;
      font-size: 19px;
      font-weight: 600;
      color: ${o};
    }

    .left-nav-subtitle {
      display: block;
      font-size: 12px;
      color: ${p};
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
      color: ${o};
    }

    .section-label {
      margin: 20px 0 12px;
      font-size: 16px;
      font-weight: 600;
      color: ${o};
    }

    .nav-error {
      background: ${"#fef2f2"};
      color: ${"#b42318"};
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 16px;
      border: 1px solid #fecaca;
    }

    .search-row {
      display: flex;
      align-items: center;
      border: 1px solid ${"#d1d5db"};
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
      border: 2px solid ${o};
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
      color: ${o};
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
      background: ${"#eceff2"};
      color: ${d};
      border-radius: 5px;
      padding: 10px 16px;
      font-size: 17px;
      font-weight: 600;
      cursor: pointer;
      transition: color 0.15s ease;
    }

    .country-btn.selected {
      border: 2px solid ${x};
      background: #fff;
      padding: 9px 15px;
      color: ${x};
    }

    .country-btn:hover {
      color: ${x};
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
      color: ${x};
    }

    .service-card.selected .service-icon {
      color: ${x};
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
      border-color: ${x};
      box-shadow: 0 0 0 1px rgba(249, 115, 22, 0.18);
    }

    .addon-card.selected .addon-title {
      color: ${x};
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
      border-color: ${x};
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
      color: ${p};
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
      border-color: ${o};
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
      color: ${o};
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
      color: ${o};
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
      border-color: ${o};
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
      background: ${"#1a2b4c"};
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
  `);var h=t(848);const f="Country",b="Country",y="Service";function v(e){const a=e;if(!a)return[];if(Array.isArray(a.data))return a.data;const t=a.data;return t&&Array.isArray(t.data)?t.data:[]}function j(e){return e.toLowerCase().replace(/[\s-_]/g,"")}const N=[{id:1,label:"Services"},{id:2,label:"Details"},{id:3,label:"Packages"},{id:4,label:"Payment"}],k=[{id:1,title:"Jurisdiction",subtitle:"Choose the jurisdiction."},{id:2,title:"Services",subtitle:"Select services to get started."},{id:3,title:"Products",subtitle:"Choose the products of your choice."},{id:4,title:"Add on Services",subtitle:"Find additional services that fit your needs."}],w=[{id:1,title:"Personal Details",subtitle:"Provide your information."},{id:2,title:"Business",subtitle:"Explain your business."}];function C(){return(0,h.jsx)("svg",{className:"search-icon",width:"18",height:"18",viewBox:"0 0 24 24","aria-hidden":!0,children:(0,h.jsx)("path",{fill:"currentColor",d:"M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"})})}function S({small:e}){return(0,h.jsx)("svg",{className:e?"icon-check icon-check--sm":"icon-check",width:e?10:12,height:e?10:12,viewBox:"0 0 24 24","aria-hidden":!0,children:(0,h.jsx)("path",{fill:"currentColor",d:"M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"})})}function P({iconSource:e}){const a={"fa-solid fa-building-user":n.B9w,"fa-solid fa-handshake-angle":n._CD,"fa-solid fa-sack-dollar":n.iwP,"fa-solid fa-circle-dollar-to-slot":n.dPr};return(0,h.jsx)(s.gc,{icon:a[e]||n.B9w})}function $({type:e}){return"starter"===e?(0,h.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,h.jsxs)("g",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,h.jsx)("circle",{cx:"12",cy:"12",r:"6",opacity:"0.5"}),(0,h.jsx)("path",{d:"M13 5.5L10.3 10H12l-.7 6.5L14.7 11H13z"}),(0,h.jsx)("path",{d:"M4.5 6.2l.8.8m13.4 10.8l.8.8m-14.2 4h1.2m12-16h1.2",opacity:"0.7"})]})}):"compliance"===e?(0,h.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,h.jsxs)("g",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,h.jsx)("path",{d:"M6 14.2l5.5-3.6 4.8 2.7-2.6.8-.8 2.8z"}),(0,h.jsx)("circle",{cx:"13.4",cy:"10.7",r:"0.8"}),(0,h.jsx)("path",{d:"M8 17.8l-2 1.2.9-2.1"}),(0,h.jsx)("path",{d:"M4.5 6.3l.8.8m5-1.7l.8.8m8.7 11.4l.8.8m-4.7 1.5l.8.8",opacity:"0.7"})]})}):(0,h.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,h.jsxs)("g",{fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,h.jsx)("path",{d:"M6.2 6.5h7.4v9.8H6.2z"}),(0,h.jsx)("path",{d:"M8 6.5V5.4h3.8v1.1M8 9.7h3.8M8 12.4h3.8M8 15h2.3"}),(0,h.jsx)("circle",{cx:"16.9",cy:"14.8",r:"2.8"}),(0,h.jsx)("path",{d:"M16.9 14.8v-1.3m0 1.3l1 .5"}),(0,h.jsx)("path",{d:"M4.6 6.3l.8.8m4.8-1.8l.8.8m9.1 11.7l.8.8m-4.8 1.5l.8.8",opacity:"0.7"})]})})}function z(e,a,t){return 1===e&&4===a?"Move to Details":2===e&&2===t?"Choose your Packages":"Next"}const D=(0,i.A)(function(e){const{datasource:a,jurisdictionDatasource:t,addonDatasource:i,productDatasource:l,packageDatasource:o,packageBenefitDatasource:c,header:d="Choose your JURISDICTION",createCaseClassName:p="AMI-GMS-CLMS-Work-NewEntityOnboarding",createCaseFlowType:m="pyStartCase",createCaseContainerName:u="primary",createCaseOpenViewAfterCreate:x=!0}=e,D=(a?.source||[]).filter(e=>e?.IsActive),A=(t?.source||[]).filter(e=>e?.Country),M=i?.source||[],I=(l?.source||[]).filter(e=>!1!==e?.IsActive),F=o?.source||[],L=c?.source||[],[E,B]=(0,r.useState)(1),[_,T]=(0,r.useState)(1),[q,U]=(0,r.useState)(""),[G,W]=(0,r.useState)(""),[O,R]=(0,r.useState)(""),[V,Y]=(0,r.useState)(""),[H,J]=(0,r.useState)(""),[K,Q]=(0,r.useState)(new Set),[X,Z]=(0,r.useState)(new Set),[ee,ae]=(0,r.useState)(""),[te,re]=(0,r.useState)([]),[ie,se]=(0,r.useState)([]),[ne,le]=(0,r.useState)([]),[oe,ce]=(0,r.useState)([]),[de,pe]=(0,r.useState)([]),[me,ue]=(0,r.useState)([]),[xe,ge]=(0,r.useState)(new Set),[he,fe]=(0,r.useState)(1),[be,ye]=(0,r.useState)(""),[ve,je]=(0,r.useState)(""),[Ne,ke]=(0,r.useState)("Code"),[we,Ce]=(0,r.useState)(""),[Se,Pe]=(0,r.useState)(""),[$e,ze]=(0,r.useState)(""),[De,Ae]=(0,r.useState)(""),[Me,Ie]=(0,r.useState)(""),[Fe,Le]=(0,r.useState)(""),[Ee,Be]=(0,r.useState)(""),[_e,Te]=(0,r.useState)(""),[qe,Ue]=(0,r.useState)(""),[Ge,We]=(0,r.useState)("CHIKAMSO20-OFF"),Oe=Boolean(V),Re=Boolean(H),Ve=K.size>0,Ye=xe.size>0,He=(0,r.useMemo)(()=>{const e=ie.length>0?ie:A,a=new Map;return e.forEach(e=>{const t=String(e.Country||"").trim();t&&!a.has(t)&&a.set(t,{name:t,isMajor:Boolean(e.IsMajor)})}),Array.from(a.values()).sort((e,a)=>e.name.localeCompare(a.name,void 0,{sensitivity:"base"}))},[ie,A]),Je=(0,r.useMemo)(()=>He.filter(e=>e.isMajor),[He]),Ke=(0,r.useMemo)(()=>{const e=q.trim().toLowerCase();return e?He.filter(a=>a.name.toLowerCase().includes(e)):He},[He,q]),Qe=(0,r.useCallback)(()=>{const a=e.getPConnect?.();return a?.getDataPageUtils?a.getDataPageUtils():a?.PCore?.getDataPageUtils?a.PCore.getDataPageUtils():window.PCore?.getDataPageUtils?window.PCore.getDataPageUtils():null},[e]);(0,r.useEffect)(()=>{let a=!1;return(async()=>{if(1!==E||1!==_)return;const t=Qe();if(t?.getDataAsync)try{const r=e.getPConnect?.()?.getContextName?.()??"",i=await t.getDataAsync("D_ActiveCountries",r,{},{pageNumber:1,pageSize:500},{select:[{field:"Country"},{field:"IsMajor"}]});a||se(v(i))}catch{a||se([])}else se([])})(),()=>{a=!0}},[E,_,Qe,e]),(0,r.useEffect)(()=>{let a=!1;return(async()=>{if(!V)return void re([]);const t=Qe();if(t?.getDataAsync)try{const r=e.getPConnect?.()?.getContextName?.()??"",i=await t.getDataAsync("D_GetServiceByCountry",r,{[f]:V},{pageNumber:1,pageSize:100},{select:[{field:"Service"},{field:"IconSource"},{field:"Country"}]});a||re(v(i))}catch{a||re([])}else re([])})(),()=>{a=!0}},[V,Qe,e]),(0,r.useEffect)(()=>{let a=!1;return(async()=>{if(!V||!H)return void le([]);const t=Qe();if(t?.getDataAsync)try{const r=e.getPConnect?.()?.getContextName?.()??"",i=await t.getDataAsync("D_GetProductByService",r,{[b]:V,[y]:H},{pageNumber:1,pageSize:200},{select:[{field:"IsActive"},{field:"IconSource"},{field:"Service"},{field:"Product"},{field:"Country"},{field:"PackageType"},{field:"Price"}]});a||le(v(i))}catch{a||le([])}else le([])})(),()=>{a=!0}},[V,H,Qe,e]),(0,r.useEffect)(()=>{let a=!1;return(async()=>{if(1!==E||4!==_)return;const t=Qe();if(t?.getDataAsync)try{const r=e.getPConnect?.()?.getContextName?.()??"",i=await t.getDataAsync("D_GetAddOnService",r,{},{pageNumber:1,pageSize:500},{select:[{field:"Name"},{field:"Country"},{field:"Price"}]});a||ce(v(i))}catch{a||ce([])}else ce([])})(),()=>{a=!0}},[E,_,Qe,e]),(0,r.useEffect)(()=>{let a=!1;return(async()=>{if(3!==E)return;const t=Qe();if(!t?.getDataAsync)return pe([]),void ue([]);try{const r=e.getPConnect?.()?.getContextName?.()??"",[i,s]=await Promise.all([t.getDataAsync("D_PackageList",r,{},{pageNumber:1,pageSize:200},{select:[{field:"Name"},{field:"PackageID"},{field:"GovtFee"}]}),t.getDataAsync("D_PackageBenefitList",r,{},{pageNumber:1,pageSize:500},{select:[{field:"PackageID"},{field:"Description"}]})]);a||(pe(v(i)),ue(v(s)))}catch{a||(pe([]),ue([]))}})(),()=>{a=!0}},[E,Qe,e]);const Xe=(0,r.useMemo)(()=>{const e=new Map;return te.length>0?te.forEach(a=>{const t=String(a.Service||"").trim();t&&!e.has(t)&&e.set(t,{service:t,icon:String(a.IconSource||"fa-solid fa-building-user")})}):D.filter(e=>!V||e.Country===V).forEach(a=>{e.has(a.Service)||e.set(a.Service,{service:a.Service,icon:a.IconSource})}),Array.from(e.values())},[D,V,te]),Ze=(0,r.useMemo)(()=>{const e=new Map,a=ne.length>0,t=I.length>0;let r;return r=a?ne.filter(e=>!1!==e?.IsActive):t?I:D.filter(e=>!V||e.Country===V),r.filter(e=>!V||String(e.Country||"").trim()===V).forEach(a=>{const t=String(a.Service||"").trim(),r=String(a.Product||"").trim();if(!t||!r)return;const i=e.get(t)||[];i.includes(r)||i.push(r),e.set(t,i)}),e},[D,V,ne,I]),ea=(0,r.useMemo)(()=>{if(!H)return[];const e=Ze.get(H)||[],a=G.trim().toLowerCase();return a?e.filter(e=>e.toLowerCase().includes(a)):e},[Ze,G,H]),aa=(0,r.useMemo)(()=>{if(!V||!H||0===K.size)return[];const e=ne.length>0,a=I.length>0;let t;t=e?ne.filter(e=>!1!==e?.IsActive):a?I:D;const r=t.filter(e=>String(e.Country||"").trim()===V&&String(e.Service||"").trim()===H);return Array.from(K).map(e=>{const a=r.filter(a=>String(a.Product||"").trim()===e);if(!a.length)return null;const t=String(a[0].Service||H),i=new Map(a.map(e=>{const a=e;return[String(a.PackageType||a["Package Type"]||"").trim(),Number(a.Price)||0]}));return{service:t,product:e,starter:i.get("Starter")||0,compliance:i.get("Compliance")||0,fullCompliance:i.get("Full-Compliance")||0}}).filter(Boolean)},[V,K,D,H,ne,I]),ta=(0,r.useMemo)(()=>aa.reduce((e,a)=>(e.starter+=a.starter,e.compliance+=a.compliance,e.fullCompliance+=a.fullCompliance,e),{starter:0,compliance:0,fullCompliance:0}),[aa]),ra=(0,r.useMemo)(()=>oe.length>0?oe:M,[oe,M]),ia=(0,r.useMemo)(()=>ra.map((e,a)=>({row:e,key:`${String(e.Country??"")}::${String(e.Name??"")}::${a}`})),[ra]),sa=(0,r.useMemo)(()=>{const e=O.trim().toLowerCase();return ia.filter(({row:a})=>!e||String(a.Name||"").toLowerCase().includes(e))},[ia,O]),na=(0,r.useMemo)(()=>ia.filter(e=>X.has(e.key)).map(e=>({name:String(e.row.Name||"").trim(),country:String(e.row.Country||"").trim(),price:Number(e.row.Price)||0})).filter(e=>e.name),[ia,X]),la=(0,r.useMemo)(()=>(de.length>0?de:F).map(e=>({Name:String(e.Name||"").trim(),PackageID:String(e.PackageID||"").trim(),GovtFee:Number(e.GovtFee)||0})).filter(e=>e.Name&&e.PackageID),[de,F]),oa=(0,r.useMemo)(()=>(me.length>0?me:L).map(e=>({PackageID:String(e.PackageID||"").trim(),Description:String(e.Description||"").trim()})).filter(e=>e.PackageID&&e.Description),[me,L]),ca=(0,r.useMemo)(()=>{const e=new Map([["starter",ta.starter],["compliance",ta.compliance],["fullcompliance",ta.fullCompliance]]),a=new Map([["starter","Covers everything you need to get your business started."],["compliance","Everything in Starter, is plus."],["fullcompliance","Everything in Compliance, is plus."]]);return la.map((t,r)=>{const i=j(t.Name),s=(e.get(i)||0)+t.GovtFee,n=s+18,l=oa.filter(e=>e.PackageID===t.PackageID).map(e=>e.Description);return{...t,index:r,normalized:i,price:s,oldPrice:n,shortDescription:a.get(i)||"A complete package built for your needs.",benefits:l}})},[la,oa,ta.starter,ta.compliance,ta.fullCompliance]),da=(0,r.useMemo)(()=>ca.filter(e=>xe.has(e.PackageID)),[ca,xe]),pa=(0,r.useMemo)(()=>0===da.length?"PACKAGE":1===da.length?da[0].Name.toUpperCase():`${da.length} PACKAGES`,[da]),ma=(0,r.useMemo)(()=>da.reduce((e,a)=>e+(Number(a.price)||0),0),[da]),ua=(0,r.useMemo)(()=>na.reduce((e,a)=>e+a.price,0),[na]),xa=(0,r.useMemo)(()=>aa.length>0?aa.map(e=>e?.product).filter(e=>Boolean(e)):Array.from(K),[aa,K]),ga=(0,r.useMemo)(()=>na.map(e=>e.name),[na]),ha=ma+ua+10,fa=(0,r.useCallback)(async()=>{if(ae(""),!(Fe.trim()&&Ee.trim()&&_e.trim()&&qe.trim()))return void ae("Please complete all mandatory payment details fields.");const a=da[0],t=a?j(a.Name):"",r=aa.map(e=>{let a=0;return"starter"===t?a=e.starter:"compliance"===t?a=e.compliance:"fullcompliance"===t&&(a=e.fullCompliance),{Product:e.product,Price:a}}),i=na.map(e=>({Name:e.name,Country:e.country,Price:e.price})),s={flowType:m,containerName:u,openCaseViewAfterCreate:x,startingFields:{Jurisdiction:V,Service:H,Products:r,AddOnServices:i,FullName:be.trim(),Email:ve.trim(),Phone:`${Ne}${we}`.trim(),Country:Se,ServiceType:$e,PlanStartPeriod:De,BusinessName:Me.trim(),Package:{Name:a?a.Name:""},PackageAmount:ma,AdditionalServices:ua,Tax:10,GrandTotal:ha}};try{const a=e.getPConnect?.();await a.getActionsApi().createWork(p,s)}catch{ae("Unable to create case. Please try again.")}},[e,Fe,Ee,_e,qe,da,aa,na,p,m,u,x,V,H,be,ve,Ne,we,Se,$e,De,Me,ma,ua,10,ha]),ba=(0,r.useCallback)(e=>{ae(""),e>1&&!Oe?ae("Please select a jurisdiction to access this step."):e>2&&!Re?ae("Please select a service to access products."):4!==e||Ve?(B(1),T(e)):ae("Please select at least one product to access this step.")},[Oe,Re,Ve]),ya=(0,r.useCallback)(()=>{if(ae(""),1!==E||1!==_||Oe)if(1!==E||2!==_||Re)if(1!==E||3!==_||Ve)if(1===E&&_<4)T(_+1);else{if(1===E&&4===_)return fe(1),void B(2);if(2===E)return 1===he?be.trim()&&ve.trim()&&we.trim()&&Se&&"Code"!==Ne?void fe(2):void ae("Please complete all mandatory personal details fields."):$e&&De&&Me.trim()?void B(3):void ae("Please complete all mandatory business details fields.");if(3===E){if(!Ye)return void ae("Please select at least one package to continue.");B(4)}}else ae("Please select at least one product to continue.");else ae("Please select a service to continue.");else ae("Please select a jurisdiction to continue.")},[E,_,Oe,Re,Ve,he,be,ve,we,Se,Ne,$e,De,Me,Ye]),va=(0,r.useCallback)(()=>{if(ae(""),!(1===E&&_>1))return 2===E?2===he?void fe(1):(B(1),void T(4)):void(3!==E?4===E&&B(3):B(2));T(_-1)},[E,_,he]);return(0,h.jsx)(g,{children:(0,h.jsxs)("div",{className:"case-card",children:[(0,h.jsxs)("div",{className:"portal-tabs",role:"tablist","aria-label":"Portal actions",children:[(0,h.jsxs)("div",{className:"portal-tab-group is-active",children:[(0,h.jsx)("button",{type:"button",role:"tab","aria-selected":!0,className:"portal-tab portal-tab--started is-selected",children:"GET STARTED"}),(0,h.jsx)("span",{className:"portal-tab-caret","aria-hidden":!0})]}),(0,h.jsx)("button",{type:"button",role:"tab","aria-selected":!1,className:"portal-tab portal-tab--callback",children:"REQUEST CALLBACK"})]}),(0,h.jsx)("div",{className:"stage-row",children:(0,h.jsx)("div",{className:"stage-box",children:(0,h.jsx)("nav",{className:"top-stepper","aria-label":"Checkout stages",children:N.map((e,a)=>(0,h.jsxs)("div",{className:"top-stepper-segment",children:[(0,h.jsxs)("button",{type:"button",className:`top-stepper-node ${E===e.id?"active":""} ${E>e.id?"complete":""}`,disabled:!0,"aria-current":E===e.id?"step":void 0,children:[(0,h.jsx)("span",{className:"top-stepper-circle",children:e.id}),(0,h.jsx)("span",{className:"top-stepper-label",children:e.label})]}),a<N.length-1?(0,h.jsx)("div",{className:"top-stepper-line","aria-hidden":!0}):null]},e.id))})})}),(0,h.jsxs)("div",{className:"layout "+(4===E?"layout--payment":""),children:[4===E?(0,h.jsxs)("aside",{className:"payment-summary","aria-label":"Payment summary",children:[(0,h.jsxs)("div",{className:"payment-summary-row",children:[(0,h.jsxs)("div",{className:"payment-summary-label",children:[(0,h.jsx)("div",{children:pa}),(0,h.jsx)("div",{className:"payment-summary-sub",children:"ANNUALY"})]}),(0,h.jsxs)("div",{className:"payment-summary-value",children:["$",ma.toFixed(2)]})]}),(0,h.jsxs)("div",{className:"payment-summary-products",children:[(0,h.jsx)("div",{className:"payment-summary-products-title",children:"Selected Products"}),xa.length?(0,h.jsx)("ul",{className:"payment-summary-products-list",children:xa.map(e=>(0,h.jsx)("li",{className:"payment-summary-products-item",children:e},e))}):(0,h.jsx)("div",{className:"payment-summary-products-empty",children:"No products selected."})]}),(0,h.jsxs)("div",{className:"payment-summary-row",children:[(0,h.jsx)("div",{className:"payment-summary-label",children:"Additional Services"}),(0,h.jsxs)("div",{className:"payment-summary-value",children:["$",ua.toFixed(2)]})]}),(0,h.jsxs)("div",{className:"payment-summary-products",children:[(0,h.jsx)("div",{className:"payment-summary-products-title",children:"Selected Additional Services"}),ga.length?(0,h.jsx)("ul",{className:"payment-summary-products-list",children:ga.map(e=>(0,h.jsx)("li",{className:"payment-summary-products-item",children:e},e))}):(0,h.jsx)("div",{className:"payment-summary-products-empty",children:"No additional services selected."})]}),(0,h.jsxs)("div",{className:"payment-summary-row",children:[(0,h.jsx)("div",{className:"payment-summary-label",children:"Tax"}),(0,h.jsxs)("div",{className:"payment-summary-value",children:["$",10..toFixed(2)]})]}),(0,h.jsx)("div",{className:"payment-summary-divider"}),(0,h.jsxs)("div",{className:"payment-summary-row payment-summary-row--total",children:[(0,h.jsx)("div",{className:"payment-summary-label",children:"You're Pay"}),(0,h.jsxs)("div",{className:"payment-summary-value",children:["$",ha.toFixed(2)]})]})]}):(0,h.jsx)("aside",{className:"left-nav","aria-label":"Service steps",children:3===E?(0,h.jsxs)("div",{className:"package-side-card",children:[(0,h.jsx)("div",{className:"package-side-icon","aria-hidden":!0,children:(0,h.jsx)(S,{})}),(0,h.jsxs)("div",{className:"package-side-text",children:[(0,h.jsx)("div",{className:"package-side-title",children:"Current Packages"}),(0,h.jsx)("div",{className:"package-side-subtitle",children:"Pick your packages available."})]}),(0,h.jsx)("div",{className:"package-side-dots","aria-hidden":!0})]}):(0,h.jsx)("ul",{className:"left-nav-list",children:(2===E?w:k).map((e,a,t)=>{const r=2===E,i=r?he===e.id:_===e.id,s=r?he>e.id:_>e.id;return(0,h.jsx)("li",{className:"left-nav-row",children:(0,h.jsxs)("button",{type:"button",className:`left-nav-item ${i?"active":""} ${s?"complete":""}`,onClick:()=>ba(e.id),"aria-current":i?"step":void 0,children:[(0,h.jsxs)("span",{className:"left-nav-rail",children:[i?(0,h.jsx)("span",{className:"left-nav-marker left-nav-marker--square",children:(0,h.jsx)(S,{})}):null,!i&&s?(0,h.jsx)("span",{className:"left-nav-marker left-nav-marker--circle left-nav-marker--done",children:(0,h.jsx)(S,{small:!0})}):null,i||s?null:(0,h.jsx)("span",{className:"left-nav-marker left-nav-marker--circle left-nav-marker--pending"}),a<t.length-1?(0,h.jsx)("span",{className:"left-nav-connector "+(s?"is-blue":"")}):null]}),(0,h.jsxs)("span",{className:"left-nav-text",children:[(0,h.jsx)("span",{className:"left-nav-title",children:e.title}),(0,h.jsx)("span",{className:"left-nav-subtitle",children:e.subtitle})]})]})},e.id)})})}),(0,h.jsxs)("div",{className:"main-column",children:[(0,h.jsx)("section",{className:"content",children:1===E&&1===_?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:d}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,(0,h.jsxs)("div",{className:"search-row",children:[(0,h.jsx)("input",{type:"text",value:q,onChange:e=>U(e.target.value),placeholder:"Search countries","aria-label":"Search country"}),(0,h.jsx)("div",{className:"search-addon",children:(0,h.jsx)("button",{type:"button",className:"search-trigger","aria-label":"Search countries",children:(0,h.jsx)(C,{})})})]}),(0,h.jsx)("h4",{className:"section-label",children:"Major Countries"}),(0,h.jsx)("div",{className:"country-grid",children:Je.map(e=>(0,h.jsx)("button",{type:"button",className:"country-btn "+(V===e.name?"selected":""),onClick:()=>{Y(e.name),J(""),Q(new Set),ae("")},children:e.name},`major-${e.name}`))}),(0,h.jsx)("h4",{className:"section-label",children:"All Countries"}),(0,h.jsx)("div",{className:"country-grid-scroll",role:"region","aria-label":"All countries scrollable list",children:(0,h.jsx)("div",{className:"country-grid country-grid--scroll-inner",children:Ke.map(e=>(0,h.jsx)("button",{type:"button",className:"country-btn "+(V===e.name?"selected":""),onClick:()=>{Y(e.name),J(""),Q(new Set),ae("")},children:e.name},`all-${e.name}`))})})]}):1===E&&2===_?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Select your SERVICE"}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,(0,h.jsx)("div",{className:"service-grid",children:Xe.map(e=>(0,h.jsxs)("button",{type:"button",className:"service-card "+(H===e.service?"selected":""),onClick:()=>{J(e.service),Q(new Set),ae("")},children:[(0,h.jsx)("span",{className:"service-icon",children:(0,h.jsx)(P,{iconSource:e.icon})}),(0,h.jsx)("span",{className:"service-title",children:e.service})]},e.service))})]}):1===E&&3===_?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Select PRODUCTS"}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,H?null:(0,h.jsx)("div",{className:"nav-error",role:"alert",children:"Please select a service first to view its products."}),(0,h.jsxs)("div",{className:"search-row",children:[(0,h.jsx)("input",{type:"text",value:G,onChange:e=>W(e.target.value),placeholder:"Search products","aria-label":"Search products"}),(0,h.jsx)("div",{className:"search-addon",children:(0,h.jsx)("button",{type:"button",className:"search-trigger","aria-label":"Search products",children:(0,h.jsx)(C,{})})})]}),H?(0,h.jsxs)("section",{children:[(0,h.jsx)("h4",{className:"section-label",children:H}),(0,h.jsx)("div",{className:"country-grid",children:ea.map(e=>(0,h.jsx)("button",{type:"button",className:"country-btn "+(K.has(e)?"selected":""),onClick:()=>{const a=new Set(K);a.has(e)?a.delete(e):a.add(e),Q(a),ae("")},children:e},e))})]}):null,aa.length?(0,h.jsx)("div",{className:"product-table-wrap",children:(0,h.jsxs)("table",{className:"product-table",children:[(0,h.jsx)("thead",{children:(0,h.jsxs)("tr",{children:[(0,h.jsxs)("th",{children:[H," Products"]}),(0,h.jsx)("th",{children:"Starter"}),(0,h.jsx)("th",{children:"Compliance"}),(0,h.jsx)("th",{children:"Full-Compliance"})]})}),(0,h.jsxs)("tbody",{children:[aa.map(e=>(0,h.jsxs)("tr",{children:[(0,h.jsx)("td",{children:(0,h.jsx)("div",{className:"table-product",children:e.product})}),(0,h.jsxs)("td",{children:["$",e.starter]}),(0,h.jsxs)("td",{children:["$",e.compliance]}),(0,h.jsxs)("td",{children:["$",e.fullCompliance]})]},`${e.service}-${e.product}`)),(0,h.jsxs)("tr",{className:"table-total-row",children:[(0,h.jsx)("td",{children:"Total"}),(0,h.jsxs)("td",{children:["$",ta.starter]}),(0,h.jsxs)("td",{children:["$",ta.compliance]}),(0,h.jsxs)("td",{children:["$",ta.fullCompliance]})]})]})]})}):null]}):1===E&&4===_?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Globalization Services"}),(0,h.jsxs)("div",{className:"search-row",children:[(0,h.jsx)("input",{type:"text",value:O,onChange:e=>R(e.target.value),placeholder:"Search","aria-label":"Search add on services"}),(0,h.jsx)("div",{className:"search-addon",children:(0,h.jsx)("button",{type:"button",className:"search-trigger","aria-label":"Search add on services",children:(0,h.jsx)(C,{})})})]}),(0,h.jsx)("div",{className:"addon-scroll-box",children:(0,h.jsx)("div",{className:"addon-grid",role:"list","aria-label":"Add on services",children:sa.map(({row:e,key:a})=>{const t=X.has(a);return(0,h.jsx)("button",{type:"button",className:"addon-card "+(t?"selected":""),"aria-pressed":t,onClick:()=>{const e=new Set(X);e.has(a)?e.delete(a):e.add(a),Z(e)},children:(0,h.jsxs)("div",{className:"addon-main",children:[(0,h.jsx)("div",{className:"addon-title",children:e.Name}),(0,h.jsx)("div",{className:"addon-subtitle",children:e.Country})]})},a)})})})]}):2===E&&1===he?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Personal Details"}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,(0,h.jsxs)("div",{className:"details-grid",children:[(0,h.jsxs)("label",{className:"details-field",children:[(0,h.jsx)("span",{className:"details-label",children:"Full Name *"}),(0,h.jsx)("input",{type:"text",className:"details-input",value:be,required:!0,onChange:e=>ye(e.target.value)})]}),(0,h.jsxs)("label",{className:"details-field",children:[(0,h.jsx)("span",{className:"details-label",children:"Email *"}),(0,h.jsx)("input",{type:"email",className:"details-input",value:ve,required:!0,onChange:e=>je(e.target.value)})]}),(0,h.jsxs)("label",{className:"details-field",children:[(0,h.jsx)("span",{className:"details-label",children:"Phone Number *"}),(0,h.jsxs)("div",{className:"phone-row",children:[(0,h.jsxs)("select",{className:"details-select details-select--code",value:Ne,required:!0,onChange:e=>ke(e.target.value),children:[(0,h.jsx)("option",{value:"Code",children:"Code"}),(0,h.jsx)("option",{value:"+1",children:"+1"}),(0,h.jsx)("option",{value:"+44",children:"+44"}),(0,h.jsx)("option",{value:"+61",children:"+61"}),(0,h.jsx)("option",{value:"+65",children:"+65"})]}),(0,h.jsx)("input",{type:"text",className:"details-input",value:we,required:!0,onChange:e=>Ce(e.target.value)})]})]}),(0,h.jsxs)("label",{className:"details-field",children:[(0,h.jsx)("span",{className:"details-label",children:"Where are you located? *"}),(0,h.jsxs)("select",{className:"details-select",value:Se,required:!0,onChange:e=>Pe(e.target.value),children:[(0,h.jsx)("option",{value:"",children:"Select Country"}),He.map(e=>(0,h.jsx)("option",{value:e.name,children:e.name},`location-${e.name}`))]})]})]})]}):2===E?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Business Details"}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,(0,h.jsxs)("div",{className:"business-form",children:[(0,h.jsxs)("div",{className:"business-field",children:[(0,h.jsx)("div",{className:"details-label",children:"I want to avail services for *"}),(0,h.jsxs)("div",{className:"radio-row",children:[(0,h.jsxs)("label",{className:"radio-option",children:[(0,h.jsx)("input",{type:"radio",name:"serviceFor",checked:"Myself"===$e,required:!0,onChange:()=>ze("Myself")}),(0,h.jsx)("span",{children:"Myself"})]}),(0,h.jsxs)("label",{className:"radio-option",children:[(0,h.jsx)("input",{type:"radio",name:"serviceFor",checked:"Business"===$e,required:!0,onChange:()=>ze("Business")}),(0,h.jsx)("span",{children:"Business"})]})]})]}),(0,h.jsxs)("div",{className:"business-field",children:[(0,h.jsx)("div",{className:"details-label",children:"When do you plan to avail Amicorp services?*"}),(0,h.jsx)("div",{className:"radio-row radio-row--wrap",children:["Immediately","Within a month","Within 2-3 months","Just exploring"].map(e=>(0,h.jsxs)("label",{className:"radio-option",children:[(0,h.jsx)("input",{type:"radio",name:"serviceTimeline",checked:De===e,required:!0,onChange:()=>Ae(e)}),(0,h.jsx)("span",{children:e})]},e))})]}),(0,h.jsxs)("label",{className:"details-field details-field--full",children:[(0,h.jsx)("span",{className:"details-label",children:"What is your business name? *"}),(0,h.jsx)("input",{type:"text",className:"details-input",value:Me,required:!0,onChange:e=>Ie(e.target.value)})]})]})]}):3===E?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h3",{className:"content-heading",children:"Packages"}),ee?(0,h.jsx)("div",{className:"nav-error",role:"alert",children:ee}):null,(0,h.jsx)("div",{className:"package-grid",role:"list","aria-label":"Available packages",children:ca.map(e=>{const a=`${e.PackageID}::${e.index}`,t=xe.has(e.PackageID),r=0!==e.index;return(0,h.jsxs)("article",{className:`package-card package-card--${e.normalized} ${t?"selected":""}`,role:"listitem","aria-selected":t,children:[(0,h.jsxs)("div",{className:"package-card-head",children:[r?(0,h.jsx)("div",{className:"package-ribbon",children:"Free Registration"}):null,(0,h.jsx)("div",{className:"package-icon","aria-hidden":!0,children:(0,h.jsx)($,{type:e.normalized})}),(0,h.jsx)("h4",{className:"package-name",children:e.Name}),(0,h.jsx)("div",{className:"package-cycle",children:"Billed annually."}),(0,h.jsxs)("div",{className:"package-price",children:["$",e.price]}),(0,h.jsxs)("div",{className:"package-old-price",children:["$",e.oldPrice]}),(0,h.jsxs)("div",{className:"package-fee",children:["Including $",e.GovtFee," govt fees"]})]}),(0,h.jsxs)("div",{className:"package-card-body",children:[(0,h.jsx)("p",{className:"package-short",children:e.shortDescription}),(0,h.jsx)("ul",{className:"package-benefits",children:e.benefits.map(a=>(0,h.jsxs)("li",{children:[(0,h.jsx)(s.gc,{icon:n.QRE,className:"package-benefit-icon","aria-hidden":!0}),(0,h.jsx)("span",{children:a})]},`${e.PackageID}-${a}`))}),(0,h.jsx)("button",{type:"button",className:"package-buy",onClick:()=>{const a=new Set;xe.has(e.PackageID)||a.add(e.PackageID),ge(a),ae("")},children:"BUY NOW"})]})]},a)})})]}):(0,h.jsxs)("div",{className:"payment-panel",children:[(0,h.jsx)("h3",{className:"payment-title",children:"Let's make Payment"}),(0,h.jsxs)("div",{className:"payment-form-grid",children:[(0,h.jsxs)("label",{className:"payment-field payment-field--half",children:[(0,h.jsxs)("span",{className:"payment-label",children:["Cardholder's Name ",(0,h.jsx)("span",{className:"payment-required",children:"*"})]}),(0,h.jsx)("input",{type:"text",value:Fe,onChange:e=>Le(e.target.value),placeholder:be?be.toUpperCase():"Enter cardholder name",className:"payment-input"})]}),(0,h.jsxs)("label",{className:"payment-field payment-field--half",children:[(0,h.jsxs)("span",{className:"payment-label",children:["Card Number ",(0,h.jsx)("span",{className:"payment-required",children:"*"})]}),(0,h.jsxs)("div",{className:"payment-card-input-wrap",children:[(0,h.jsxs)("div",{className:"payment-card-icons","aria-hidden":!0,children:[(0,h.jsx)("span",{className:"payment-card-badge payment-card-badge--visa",children:"VISA"}),(0,h.jsx)("span",{className:"payment-card-badge payment-card-badge--mastercard"}),(0,h.jsx)("span",{className:"payment-card-badge payment-card-badge--rupay",children:"RuPay"})]}),(0,h.jsx)("input",{type:"text",value:Ee,onChange:e=>(e=>{const a=e.replace(/\D/g,"").slice(0,16),t=a.match(/.{1,4}/g)?.join("-")??"";Be(t)})(e.target.value),placeholder:"3838-8383-8383-8383",className:"payment-input payment-input--card",inputMode:"numeric",maxLength:19})]})]}),(0,h.jsxs)("label",{className:"payment-field",children:[(0,h.jsxs)("span",{className:"payment-label",children:["Expiry Date ",(0,h.jsx)("span",{className:"payment-required",children:"*"})]}),(0,h.jsx)("input",{type:"text",value:_e,onChange:e=>(e=>{const a=e.replace(/\D/g,"").slice(0,4),t=a.slice(0,2),r=a.slice(2,4),i=e.length<_e.length;a.length<=2?Te(i||2!==a.length?t:`${t}/`):Te(`${t}/${r}`)})(e.target.value),placeholder:"MM/DD",className:"payment-input",inputMode:"numeric",maxLength:5})]}),(0,h.jsxs)("label",{className:"payment-field",children:[(0,h.jsxs)("span",{className:"payment-label",children:["CVV ",(0,h.jsx)("span",{className:"payment-required",children:"*"})]}),(0,h.jsx)("input",{type:"password",value:qe,onChange:e=>Ue(e.target.value),placeholder:"986",className:"payment-input"})]}),(0,h.jsxs)("label",{className:"payment-field payment-field--half",children:[(0,h.jsx)("span",{className:"payment-label",children:"Discount Code"}),(0,h.jsxs)("div",{className:"payment-discount-row",children:[(0,h.jsx)("input",{type:"text",value:Ge,onChange:e=>We(e.target.value),className:"payment-input"}),(0,h.jsx)("button",{type:"button",className:"payment-apply-btn",children:"APPLY"})]})]})]}),(0,h.jsxs)("div",{className:"payment-actions",children:[(0,h.jsx)("button",{type:"button",className:"btn-prev",onClick:va,children:"Previous"}),(0,h.jsx)("button",{type:"button",className:"btn-next",onClick:fa,children:"PAY"})]})]})}),4!==E?(0,h.jsxs)("footer",{className:"content-footer",children:[(1!==E||1!==_)&&(0,h.jsx)("button",{type:"button",className:"btn-prev",onClick:va,children:"Previous"}),(0,h.jsx)("button",{type:"button",className:"btn-next",onClick:ya,children:z(E,_,he)})]}):null]})]})]})})})},957:(e,a,t)=>{window?.__webpack_nonce__&&(t.nc=window.__webpack_nonce__)}}]);
//# sourceMappingURL=NC1001_Nt_CustomDX_ServiceWidget.8db4cb56.js.map