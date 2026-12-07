import styles from './ActionButton.module.css';
import { classes } from '../../util/utils.js';

export const ActionButton = ({ onClick, label, text, icon, primary }) => {
  return <>
    <div onClick={onClick}
         className={classes(styles.Button, primary ? styles.Primary : null)}
         title={label ?? text}>
      <i className={`fa fa-${icon}`} aria-hidden="true"></i>
      {text ? <span>{text}</span> : null}
    </div>
  </>;
};