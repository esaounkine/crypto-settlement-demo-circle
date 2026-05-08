export const classes = (...args) => {
  return args.filter(Boolean).join(' ');
};

export const capitalise = (str) => {
  if (!str) {
    return '';
  }
  return str.split(' ').map(s =>
    s[0].toUpperCase() + s.slice(1),
  ).join(' ');
};