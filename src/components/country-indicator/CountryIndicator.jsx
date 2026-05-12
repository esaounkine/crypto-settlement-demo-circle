const flagMapping = {
  US: '🇺🇸', // United States
  GB: '🇬🇧', // United Kingdom
  CA: '🇨🇦', // Canada
  FR: '🇫🇷', // France
  DE: '🇩🇪', // Germany
  JP: '🇯🇵', // Japan
  IN: '🇮🇳', // India
  CN: '🇨🇳', // China
  BR: '🇧🇷', // Brazil
  GR: '🇬🇷', // Greece
  IT: '🇮🇹', // Italy
  RU: '🇷🇺', // Russia
  ES: '🇪🇸', // Spain
  AU: '🇦🇺', // Australia
  MX: '🇲🇽', // Mexico
  KR: '🇰🇷', // South Korea
  SA: '🇸🇦', // Saudi Arabia
  ZA: '🇿🇦', // South Africa
  SE: '🇸🇪', // Sweden
  NL: '🇳🇱', // Netherlands
};

export const CountryIndicator = ({ country }) => {
  return <span title={country}>
    <span dangerouslySetInnerHTML={{ __html: flagMapping[country] || '🏳️' }} />
  </span>;
};