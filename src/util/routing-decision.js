// `nodes` and `edges` are declared separately so paths can converge on shared
// nodes (e.g. several rules fall through to `euFiatRail`), which a nested tree
// can't express. This shape also maps 1:1 onto a Mermaid graph (see toMermaid).

const routes = {
  local: { name: 'local' },
  swift: { name: 'swift' },
  sepa: { name: 'sepa' },
  blockchain: { name: 'blockchain' },
};

const EU_COUNTRIES = new Set([ // ISO 3166-1 alpha-2, EU/SEPA-eligible
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
]);

const SUPPORTED_CHAINS = new Set(['SOL', 'ETH']);
const SUPPORTED_CURRENCIES = new Set(['USD', 'EUR']); // convertible to USDC / EURC
const HIGH_VALUE_THRESHOLD = 1_000_000;

const isInEu = (country) => EU_COUNTRIES.has(country);

const hasSufficientLiquidity = (liquidityState, amount) => {
  const balances = liquidityState?.balances ?? liquidityState?.available ?? [];
  const total = balances.reduce((sum, balance) => sum + Number(balance?.amount ?? 0), 0);
  return total >= Number(amount ?? 0);
};

const sameCountry = ({ sender, beneficiary }) => sender?.country === beneficiary?.country;
const beneficiaryOnChain = ({ beneficiary }) => Boolean(beneficiary?.chain && beneficiary?.address);
const chainSupported = ({ beneficiary }) => SUPPORTED_CHAINS.has(beneficiary?.chain);
const currencySupported = ({ currency }) => SUPPORTED_CURRENCIES.has(currency);
const highValue = ({ amount }) => Number(amount ?? 0) >= HIGH_VALUE_THRESHOLD;
const sentOnWeekend = ({ sentAt }) => [0, 6].includes(new Date(sentAt).getDay());
const bothInEu = ({ sender, beneficiary }) => isInEu(sender?.country) && isInEu(beneficiary?.country);
const optimisedForSpeed = ({ optimisation }) => optimisation === 'speed';
const sufficientLiquidity = ({ liquidityState, amount }) => hasSufficientLiquidity(liquidityState, amount);
const fiatCost = (context) => (bothInEu(context) ? 0.5 : 25);
const onChainCost = ({ amount }) => 1 + Number(amount ?? 0) * 0.001;
const onChainCheaper = (context) => onChainCost(context) < fiatCost(context);

const ask = (question, test) => ({ type: 'decision', question, test });
const settle = (route) => ({ type: 'outcome', route });

export const ROOT = 'sameCountry';

export const nodes = {
  sameCountry: ask('Is it from country A to country A?', sameCountry),
  beneficiaryOnChain: ask('Does the beneficiary have a blockchain address?', beneficiaryOnChain),
  chainSupported: ask('Is the beneficiary chain supported?', chainSupported),
  currencySupported: ask('Is the currency convertible to a supported stablecoin?', currencySupported),
  highValue: ask('Is it a high-value payment?', highValue),
  weekend: ask('Was it sent on the weekend?', sentOnWeekend),
  optimised: ask('Is it optimised for speed?', optimisedForSpeed),
  finalCost: ask('Is on-chain settlement cheaper after conversion?', onChainCheaper),
  liquidity: ask('Is there sufficient liquidity on the system account?', sufficientLiquidity),
  euFiatRail: ask('Are both parties in the EU?', bothInEu),

  local: settle('local'),
  sepa: settle('sepa'),
  swift: settle('swift'),
  blockchain: settle('blockchain'),
};

export const edges = {
  sameCountry: { yes: 'local', no: 'beneficiaryOnChain' },
  beneficiaryOnChain: { yes: 'chainSupported', no: 'euFiatRail' },
  chainSupported: { yes: 'currencySupported', no: 'euFiatRail' },
  currencySupported: { yes: 'highValue', no: 'euFiatRail' },
  highValue: { yes: 'euFiatRail', no: 'weekend' },
  weekend: { yes: 'liquidity', no: 'optimised' },
  optimised: { yes: 'liquidity', no: 'finalCost' },
  finalCost: { yes: 'liquidity', no: 'euFiatRail' },
  liquidity: { yes: 'blockchain', no: 'euFiatRail' },
  euFiatRail: { yes: 'sepa', no: 'swift' },
};

export const getRoutingDecision = ({
  amount,
  currency = 'USD', // payment currency, settled on-chain as USDC/EURC
  optimisation = 'speed', // 'speed' or 'cost'
  sentAt,
  beneficiary, // { name, country, bic/accno, or chain/address }
  sender, // { name, country }
  liquidityState, // { balances } of the system account at Circle
}) => {
  const context = { amount, currency, optimisation, sentAt, beneficiary, sender, liquidityState };
  const trace = [];
  let id = ROOT;
  const path = [id];

  while (nodes[id].type === 'decision') {
    const { question, test } = nodes[id];
    const answer = test(context);
    trace.push({ nodeId: id, question, answer });

    id = answer ? edges[id].yes : edges[id].no;
    path.push(id);
  }

  return {
    route: routes[nodes[id].route].name,
    path,
    trace,
  };
};

export const toMermaid = () => {
  const lines = ['flowchart TD'];

  for (const [id, node] of Object.entries(nodes)) {
    lines.push(node.type === 'decision'
      ? `  ${id}{"${node.question}"}`
      : `  ${id}(["${node.route}"])`);
  }

  for (const [from, { yes, no }] of Object.entries(edges)) {
    lines.push(`  ${from} -->|yes| ${yes}`);
    lines.push(`  ${from} -->|no| ${no}`);
  }

  return lines.join('\n');
};
