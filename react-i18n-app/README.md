harman-store/
├── .env
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
├── main.tsx
├── App.tsx
├── index.css
│
├── i18n/
│ ├── i18n.ts
│ └── locales/
│ ├── en/
│ │ ├── common.json
│ │ ├── products.json
│ │ ├── checkout.json
│ └── fr/
│ ├── common.json
│ ├── products.json
│ ├── checkout.json
│
├── components/
│ ├── common/
│ │ ├── LocaleSwitcher.tsx
│ │ ├── FormattedDate.tsx
│ │ ├── FormattedCurrency.tsx
│ │ ├── FormattedNumber.tsx
│ │ └── ErrorBoundary.tsx
│ ├── cart/
│ │ ├── CartItem.tsx
│ │ └── CartSummary.tsx
│ └── products/
│ ├── ProductCard.tsx
│ └── ProductList.tsx
│
├── hooks/
│ ├── useTranslationHook.ts
│ ├── useLocale.ts
│ ├── useFormattedDate.ts
│ ├── useFormattedCurrency.ts
│ ├── useFormattedNumber.ts
│ └── useI18nContext.ts
│
├── redux/
│ ├── store.ts
│ └── slices/
│ └── localeSlice.ts
│
├── store/
│ └── userStore.ts # Zustand store
│
├── pages/
│ ├── HomePage.tsx
│ ├── ProductPage.tsx
│ ├── CartPage.tsx
│ └── CheckoutPage.tsx
│
├── utils/
│ ├── currencyUtils.ts
│ ├── dateUtils.ts
│ └── api.ts
│
├── tests/
│ ├── e2e/
│ │ ├── locale-switch.spec.ts
│ │ ├── currency-format.spec.ts
│ │ └── rtl-layout.spec.ts
│ └── unit/
│ └── hooks/
│ └── useLocale.test.ts
│
└── assets/
├── icons/
└── images/
