export const keywordToPictFn = (mapping) => (keyword) => {
  const pict = mapping[keyword] ?? 'question';
  return <span title={keyword}>
      <i className={`fa fa-${pict}`} aria-hidden="true"></i>
    </span>;
};

export const statusPict = keywordToPictFn({
  'completed': 'check',
  'waiting': 'hourglass',
  // Circle API statuses below
  'complete': 'check',
  'active': 'check',
  'pending': 'clock-o',
  'failed': 'times',
  'inactive': 'times',
});