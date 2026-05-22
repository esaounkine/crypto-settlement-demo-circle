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

export const groupBy = (arr, propName) => {
  return arr.reduce((acc, curr) => {
    const propVal = curr[propName];

    if (!acc[propVal]) {
      acc[propVal] = [];
    }

    acc[propVal].push(curr);

    return acc;
  }, {});
};

export const indexBy = (arr, propName) => {
  return arr.reduce((acc, curr) => {
    const propVal = curr[propName];

    acc[propVal] = curr;

    return acc;
  }, {});
};