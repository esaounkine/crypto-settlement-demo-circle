import styles from './Input.module.css';
import { capitalise } from '../../util/utils.js';

export const Input = (
  { id, value, onChange, label, type = 'text', children, ...rest },
) => {
  const _label = capitalise(label);
  return <>
    <div className={styles.Container}>
      <label htmlFor={id}>{_label}</label>
      {children
        ? children
        : <input type={type}
                 className={styles.Input}
                 value={value}
                 id={id}
                 onChange={e => onChange && onChange(e.target.value)}
                 placeholder={_label}
                 {...rest} />}
    </div>
  </>;
};