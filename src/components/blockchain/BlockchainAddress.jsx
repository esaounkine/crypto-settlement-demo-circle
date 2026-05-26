import styles from './BlockchainAddress.module.css';
import { Clipboard } from '../clipboard/Clipboard.jsx';
import { QRCodeSVG } from 'qrcode.react';


export const BlockchainAddress = (
  {
    chain,
    address,
    enabled = true,
    showQrCode = false,
  },
) => {
  const formatted = address?.match(/(.{4})/g);

  return <>
    <div className={styles.AddressBox}>
      {!showQrCode ? null
        : <QRCodeSVG value={address} />}
      <div className={styles.Chain}>{chain}</div>
      <div className={styles.AddressValue}>
        {!Array.isArray(formatted) ? formatted
          : formatted.map((ch, i) =>
            <span key={ch}
                  className={i === 0 || i === formatted.length - 1 ? styles.Highlight : ''}>{ch}</span>,
          )}
      </div>
      {!enabled ? null
        : <Clipboard text={address} />}
    </div>
  </>;
};