import styles from './Clipboard.module.css';
import { toast } from 'react-hot-toast';

export const Clipboard = ({ text }) => {
  const onCopy = () => {
    navigator.clipboard.writeText(text);
    toast.success('Copied!');
  };

  return <div className={styles.Container} onClick={onCopy}>
    <i className={'fa fa-copy'} title={'Copy'}></i>
  </div>;
};