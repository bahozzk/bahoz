import { useLanguage } from '../../lib/LanguageContext';
import { DonationForm, type PaymentReturnStatus } from '../donation/DonationForm';
import styles from '../../styles/Panels.module.css';

interface SupportTabProps {
  paymentReturnStatus: PaymentReturnStatus;
  onResetPaymentStatus: () => void;
}

export function SupportTab({
  paymentReturnStatus,
  onResetPaymentStatus,
}: SupportTabProps) {
  const { t } = useLanguage();

  return (
    <article
      id="panel-support"
      role="tabpanel"
      aria-labelledby="tab-support"
      className={styles.article}
    >
      <header>
        <h2 className={styles.articleTitle}>{t.supportTitle}</h2>
        <p className={styles.subtitle}>{t.supportSubtitle}</p>
      </header>

      <DonationForm
        returnStatus={paymentReturnStatus}
        onResetStatus={onResetPaymentStatus}
      />
    </article>
  );
}
