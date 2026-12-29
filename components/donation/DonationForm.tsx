import { useMemo, useState, type FormEvent } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { AlertCircle, CheckCircle2, Lock, XCircle } from 'lucide-react';
import { useLanguage } from '../../lib/LanguageContext';
import {
  MAX_DONATION_EUR,
  MIN_DONATION_EUR,
  PRESET_DONATIONS_EUR,
  parseDonationAmount,
} from '../../lib/validation';
import { CheckoutForm } from './CheckoutForm';
import styles from '../../styles/Panels.module.css';

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const hasValidPublishableKey = Boolean(
  publishableKey &&
    publishableKey.startsWith('pk_') &&
    !publishableKey.includes('replace_with')
);
const stripePromise = hasValidPublishableKey
  ? loadStripe(publishableKey as string)
  : null;

export type PaymentReturnStatus = 'succeeded' | 'failed' | 'canceled' | null;

interface DonationFormProps {
  returnStatus: PaymentReturnStatus;
  onResetStatus: () => void;
}

export function DonationForm({ returnStatus, onResetStatus }: DonationFormProps) {
  const { locale, t } = useLanguage();
  const [amountEur, setAmountEur] = useState<number>(10);
  const [showCustom, setShowCustom] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);
  const [inlineSuccess, setInlineSuccess] = useState(false);

  const elementsOptions = useMemo(
    () => ({
      mode: 'payment' as const,
      amount: amountEur * 100,
      currency: 'eur',
      locale,
      appearance: {
        theme: 'night' as const,
        variables: {
          colorPrimary: '#ffffff',
          colorBackground: '#111113',
          colorText: '#fafafa',
          colorDanger: '#ef4444',
          borderRadius: '12px',
          fontFamily: 'Poppins, system-ui, sans-serif',
        },
      },
    }),
    [amountEur, locale]
  );

  const activeStatus: PaymentReturnStatus = inlineSuccess ? 'succeeded' : returnStatus;

  const handleApplyCustom = (event: FormEvent) => {
    event.preventDefault();
    const parsed = parseDonationAmount(customInput);
    if (parsed === null) {
      setCustomError(t.invalidAmountError);
      return;
    }
    setCustomError(null);
    setAmountEur(parsed);
    setShowCustom(false);
  };

  const handleRestart = () => {
    setInlineSuccess(false);
    setCustomError(null);
    onResetStatus();
  };

  if (activeStatus === 'succeeded') {
    return (
      <div className={styles.supportCard}>
        <div className={styles.resultState}>
          <CheckCircle2 size={44} className={styles.resultIconSuccess} aria-hidden="true" />
          <h3 className={styles.resultTitle}>{t.paymentSuccessTitle}</h3>
          <p className={styles.resultDesc}>{t.paymentSuccessDesc}</p>
          <button type="button" onClick={handleRestart} className={styles.secondaryBtn}>
            {t.makeAnotherDonation}
          </button>
        </div>
      </div>
    );
  }

  if (activeStatus === 'failed') {
    return (
      <div className={styles.supportCard}>
        <div className={styles.resultState}>
          <XCircle size={44} className={styles.resultIconError} aria-hidden="true" />
          <h3 className={styles.resultTitle}>{t.paymentFailedTitle}</h3>
          <p className={styles.resultDesc}>{t.paymentFailedDesc}</p>
          <button type="button" onClick={handleRestart} className={styles.primaryBtn}>
            {t.makeAnotherDonation}
          </button>
        </div>
      </div>
    );
  }

  if (activeStatus === 'canceled') {
    return (
      <div className={styles.supportCard}>
        <div className={styles.resultState}>
          <AlertCircle size={44} className={styles.resultIconWarning} aria-hidden="true" />
          <h3 className={styles.resultTitle}>{t.paymentCanceledTitle}</h3>
          <p className={styles.resultDesc}>{t.paymentCanceledDesc}</p>
          <button type="button" onClick={handleRestart} className={styles.primaryBtn}>
            {t.makeAnotherDonation}
          </button>
        </div>
      </div>
    );
  }

  const isPreset = (PRESET_DONATIONS_EUR as readonly number[]).includes(amountEur);

  return (
    <div className={styles.supportCard}>
      <p className={styles.amountLabel}>{t.selectAmount}</p>

      <div className={styles.amountGrid}>
        {PRESET_DONATIONS_EUR.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setAmountEur(preset);
              setShowCustom(false);
              setCustomError(null);
            }}
            className={`${styles.amountBtn} ${
              !showCustom && amountEur === preset ? styles.amountBtnActive : ''
            }`}
          >
            €{preset}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            setShowCustom(true);
            setCustomInput(isPreset ? '' : String(amountEur));
          }}
          className={`${styles.amountBtn} ${
            showCustom || !isPreset ? styles.amountBtnActive : ''
          }`}
        >
          {!showCustom && !isPreset ? `€${amountEur}` : t.customAmount}
        </button>
      </div>

      {showCustom && (
        <form onSubmit={handleApplyCustom} noValidate className={styles.customAmountForm}>
          <div className={styles.customInputWrap}>
            <label htmlFor="custom-donation-eur" className="sr-only">
              {t.customAmountPlaceholder}
            </label>
            <input
              id="custom-donation-eur"
              type="number"
              inputMode="numeric"
              min={MIN_DONATION_EUR}
              max={MAX_DONATION_EUR}
              step={1}
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                if (customError) setCustomError(null);
              }}
              placeholder={t.customAmountPlaceholder}
              className={styles.customInput}
            />
            <span className={styles.currencySuffix}>€</span>
          </div>
          <button type="submit" className={styles.primaryBtn}>
            {t.applyAmount}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowCustom(false);
              setCustomError(null);
            }}
            className={styles.secondaryBtn}
          >
            {t.cancelCustom}
          </button>
        </form>
      )}

      {customError && (
        <div className={`${styles.statusBox} ${styles.statusError}`} role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{customError}</span>
        </div>
      )}

      {!stripePromise ? (
        <div className={`${styles.statusBox} ${styles.statusWarning}`} role="status">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{t.stripeMissingKey}</span>
        </div>
      ) : (
        <Elements stripe={stripePromise} options={elementsOptions}>
          <CheckoutForm
            amountEur={amountEur}
            onSuccess={() => setInlineSuccess(true)}
          />
        </Elements>
      )}

      <p className={styles.securityNote}>
        <Lock size={12} aria-hidden="true" />
        <span>{t.stripeSecurityNote}</span>
      </p>
    </div>
  );
}
