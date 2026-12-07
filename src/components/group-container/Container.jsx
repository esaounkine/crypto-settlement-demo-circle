import styles from './Container.module.css';
import { classes } from '../../util/utils.js';
import { useState } from 'react';
import { Carousel } from '../carousel/Carousel.jsx';

export const Container = ({ title, children }) => {
  return <>
    <section className={styles.Container}>
      <div className={styles.Title}>{title}</div>

      {children}
    </section>
  </>;
};

export const Group = (
  {
    title,
    children,
    controls,
    orientation = 'list',
    condensedView = null,
    collapsed = false,
    expandable = true,
    onToggle,
  },
) => {
  const [isCollapsed, setCollapsed] = useState(collapsed);

  const toggleState = () => {
    if (expandable) {
      setCollapsed(!isCollapsed);
      onToggle?.(!isCollapsed);
    }
  };

  const isCarousel = orientation === 'carousel';

  return <>
    <div className={styles.Group}>
      <div className={styles.Header}>
        <div className={styles.Subtitle} onClick={toggleState}>
          {!expandable ? null
            : <i className={`fa fa-${isCollapsed ? 'angle-down' : 'angle-up'}`} aria-hidden="true"></i>}

          <span>{title}</span>
        </div>

        {condensedView ?? null}

        <GroupControls className={styles.Controls}>
          {controls}
        </GroupControls>
      </div>

      {isCollapsed
        ? null
        : isCarousel
          ? <Carousel>{children}</Carousel>
          : <>{children}</>
      }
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
