import { Dropdown } from '../dropdown/Dropdown.jsx';

const SUPPORTED_CHAINS = [
  'ALGO', 'APTOS', 'ARB', 'AVAX', 'BASE', 'CELO', 'ETH', 'HBAR', 'NEAR', 'NOBLE', 'OP', 'PAH', 'POLY', 'SOL', 'SUI', 'UNI', 'XLM', 'XRP', 'ZKS',
];

export const ChainSelect = ({ id, value, onChange }) => {
  return <Dropdown id={id} value={value} onChange={onChange} values={SUPPORTED_CHAINS}/>;
};