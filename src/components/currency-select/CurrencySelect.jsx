const SUPPORTED_CURRENCIES = [
  'USD',
];

export const CurrencySelect = ({ id, value }) => {
  return <>
    <select id={id} value={value}>
      {
        SUPPORTED_CURRENCIES.map((c, i) =>
          <option key={`currency-${i}`} value={c}>{c}</option>)
      }
    </select>
  </>;
};