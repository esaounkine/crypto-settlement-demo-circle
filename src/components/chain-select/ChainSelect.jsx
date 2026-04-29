const SUPPORTED_CHAINS = [
  'ALGO', 'APTOS', 'ARB', 'AVAX', 'BASE', 'CELO', 'ETH', 'HBAR', 'NEAR', 'NOBLE', 'OP', 'PAH', 'POLY', 'SOL', 'SUI', 'UNI', 'XLM', 'XRP', 'ZKS',
];

export const ChainSelect = ({ id, value }) => {
  return <>
    <select id={id} value={value}>
      {
        SUPPORTED_CHAINS.map((c, i) =>
          <option key={`chain-${i}`} value={c}>{c}</option>)
      }
    </select>
  </>;
};