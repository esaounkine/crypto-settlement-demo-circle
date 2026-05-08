export const keywordToPictFn = (mapping) => (keyword) => {
  const pict = mapping[keyword] ?? 'question';
  return <span title={keyword}>
      <i className={`fa fa-${pict}`} aria-hidden="true"></i>
    </span>;
};