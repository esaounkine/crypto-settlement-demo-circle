import styles from './Container.module.css';
import { classes } from '../../util/utils.js';

export const Container = ({ title, children }) => {
  return <>
    <section className={styles.Container}>
      <div className={styles.Title}>{title}</div>

      {children}
    </section>
  </>;
};

export const Group = ({ title, children, controls }) => {
  return <>
    <div className={styles.Group}>
      <div className={styles.Subtitle}>{title}</div>
      <GroupControls className={styles.Controls}>
        {controls}
      </GroupControls>

      {children}
    </div>
  </>;
};

export const GroupControls = ({ children, className, anchor = 'left' }) => {
  return <>
    <div className={classes(
      styles.GroupControls,
      anchor === 'right' ? styles.Right : null,
      className,
    )}>
      {children}
    </div>
  </>;
};
