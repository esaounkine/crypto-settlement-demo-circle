export const classes = (...args) => {
  return args.filter(Boolean).join(' ');
};