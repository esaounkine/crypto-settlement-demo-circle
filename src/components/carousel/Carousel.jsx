import { useState } from 'react';
import styles from './Carousel.module.css';

export const Carousel = ({ children }) => {
  const [index, setIndex] = useState(0);

  const items = Array.isArray(children) ? children : [children];
  const count = items.length;

  const goPrev = () => setIndex(index > 0 ? index - 1 : count - 1);
  const goNext = () => setIndex(index < count - 1 ? index + 1 : 0);

  return <>
    <div className={styles.Carousel}>
      {count < 2 ? null : <a href={'#'} onClick={() => goPrev()}>&larr;</a>}

      <div className={styles.CarouselItem}>
        {items[index]}
      </div>

      {count < 2 ? null : <a href={'#'} onClick={() => goNext()}>&rarr;</a>}
    </div>

    {count < 2 ? null
      : <div className={styles.CarouselDots}>
        {items.map((_, i) =>
          <a key={`dot-${i}`} href={'#'} className={i === index ? styles.ActiveDot : ''}
             onClick={() => setIndex(i)}>&bull;</a>)}
      </div>}
  </>;
};

