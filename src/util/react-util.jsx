export const keywordToPictFn = (mapping) => (keyword) => {
  const pict = mapping[keyword] ?? 'question';
  return <span title={keyword}>
      <i className={`fa fa-${pict}`} aria-hidden="true"></i>
    </span>;
};

export const statusPict = keywordToPictFn({
  'complete': 'check',
  'completed': 'check',
  'active': 'check',
  'pending': 'clock-o',
  'failed': 'times',
  'inactive': 'times',
});