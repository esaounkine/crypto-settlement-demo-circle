import { Dropdown } from '../dropdown/Dropdown.jsx';

const SUPPORTED_CHAINS = [
  'ALGO', 'APTOS', 'ARB', 'AVAX', 'BASE', 'CELO', 'ETH', 'HBAR', 'NEAR', 'NOBLE', 'OP', 'PAH', 'POLY', 'SOL', 'SUI', 'UNI', 'XLM', 'XRP', 'ZKS',
];

export const ChainSelect = ({ id, value, onChange, excludeChains, includeChains }) => {
  const filteredChains = SUPPORTED_CHAINS
    .filter(c => !excludeChains?.includes(c))
    .filter(c => includeChains ? includeChains.includes(c) : true);
  return <Dropdown id={id} value={value} onChange={onChange} values={filteredChains}/>;
};