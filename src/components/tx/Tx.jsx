import styles from './Tx.module.css';
import { keywordToPictFn, statusPict } from '../../util/react-util.jsx';
import { DateTime } from '../date/DateTime.jsx';
import { CurrencyAmount } from '../amount/CurrencyAmount.jsx';
import { classes } from '../../util/utils.js';

/**
 * Example tx data:
 * {
 *  "source":{"type":"customer","id":"tenant-1-role-cust-user"},
 *  "target":{"chain":"SOL","address":"2QCaWxGSDPidZiSDX8gsQBVcZd86ovuKPqdG7tPZ2GrR"},
 *  "amount":"51",
 *  "currency":"USD",
 *  "status":"completed",
 *  "createdAt":"2026-05-22T15:38:29.944040Z",
 *  "payoutId":"08b6aeec-ff40-4da0-bf9f-8ccac85af938",
 *  "payout": {... the payout matching the ID in payoutId ...},
 *  "direction":"in"|"out",
 *  "counterpart": {... the recipient/sender matching the target address ...}
 * }
 *
 * @param tx
 * @returns {React.JSX.Element}
 * @constructor
 */
export const Tx = (tx) => {
  const { payout, counterpart } = tx;

  const elapsedTimeS = !payout ? '∞'
    : Math.ceil((
      new Date(payout.updateDate).getTime() - new Date(payout.createDate).getTime()
    ) / 1000);

  const directionPict = keywordToPictFn({
    'in': 'download',
    'out': 'upload',
  });

  return <>
    <div className={classes(styles.Container)}>
      <div className={styles.Row}>
        <div className={styles.Col}>
          <div className={styles.Row}>
            {statusPict(payout?.status ?? 'waiting')}
            {directionPict(tx.direction)}
            <DateTime value={tx.createdAt} />
            {!payout?.updateDate ? null
              : <>
                <span>&rarr;</span>
                <DateTime value={payout.updateDate} />
                <span>({elapsedTimeS} sec)</span>
              </>}
          </div>
          {tx.direction === 'out'
            ? <div className={styles.Row}>
              <span className={styles.DatumLabel}>To:</span>
              <span className={styles.DatumValue}>
            {counterpart
              ? counterpart?.metadata?.nickname
              : tx.target.address} / {tx.target?.chain}</span>
            </div>
            : <div className={styles.Row}>
              <span className={styles.DatumLabel}>From:</span>
              <span>{tx.source.id}</span>
            </div>}
          {!payout?.fees && !payout?.networkFees ? null
            : <div className={styles.Row}>
              {!payout?.fees ? null
                : <div className={styles.Row}>
                  <span className={styles.DatumLabel}>Fees:</span>
                  <CurrencyAmount {...payout.fees} />
                </div>}
              {!payout?.networkFees ? null
                : <div className={styles.Row}>
                  <span className={styles.DatumLabel}>Network fees:</span>
                  <CurrencyAmount {...payout.networkFees} />
                </div>}
            </div>}
          {!(tx.txHash ?? tx.transactionHash) ? null
            : <div className={styles.Row}>
              <span className={styles.DatumLabel}>Tx hash:</span>
              {tx.txHash ?? tx.transactionHash}
            </div>}
          {!payout?.errorCode ? null
            : <div className={styles.Row}>
              <span className={styles.DatumLabel}>Error code:</span>
              {payout?.errorCode}
            </div>}
        </div>
        <div className={styles.Col}>
          <div className={styles.Row}>
            <CurrencyAmount amount={tx.amount * (tx.direction === 'out' ? -1 : 1)}
                            currency={tx.currency}
                            highlight={true} />
          </div>
        </div>
      </div>

    </div>
  </>;
};