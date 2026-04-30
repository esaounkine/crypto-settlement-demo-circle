export const Dropdown = ({ values, id, value, onChange }) => {
  return <>
    <select id={id} value={value}>
      {
        (values ?? []).map((c, i) =>
          <option key={`${id}-opt-${i}`} value={c.value ?? c} onChange={onChange}>{c.label ?? c}</option>)
      }
    </select>
  </>;
};