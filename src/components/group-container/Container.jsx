import styles from './Container.module.css';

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
      <div className={styles.GroupControls}>
        {controls}
      </div>

      {children}
    </div>
  </>;
};
