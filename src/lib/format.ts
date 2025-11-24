export const formatCurrency = (value: number, currency = "ZAR", locale = "en-ZA") =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  