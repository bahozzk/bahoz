import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  LinkAuthenticationElement,
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { AlertCircle, Loader2, Lock } from 'lucide-react';
import { useLanguage } from '../../lib/LanguageContext';
import type { PaymentIntentErrorResponse } from '../../types';
import styles from '../../styles/Panels.module.css';

interface CheckoutFormProps {
  amountEur: number;
  onSuccess: () => void;
}

export function CheckoutForm({ amountEur, onSuccess }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [visiblePaymentCount, setVisiblePaymentCount] = useState<number | null>(null);

  useEffect(() => {
    // Mobile: show only card + Apple/Google Pay (rest under "Plus"); Desktop: keep 5
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    setVisiblePaymentCount(isDesktop ? 5 : 2);
  }, []);

  const paymentElementOptions = useMemo(
    () => ({
      layout: {
        type: 'accordion' as const,
        visibleAccordionItemsCount: visiblePaymentCount ?? 2,
      },
      paymentMethodOrder: ['card', 'apple_pay', 'google_pay'],
    }),
    [visiblePaymentCount]
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements || isProcessing) return;

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      // 1. Validate PaymentElement fields & wallets before creating any PaymentIntent
      const { error: submitError } = await elements.submit();
      if (submitError) {
        setErrorMessage(submitError.message || t.stripePaymentDeclined);
        return;
      }

      // 2. Create server-side PaymentIntent only when user commits to paying
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amountEur }),
      });

      const payload = (await response.json()) as {
        clientSecret?: string;
        errorCode?: PaymentIntentErrorResponse['errorCode'];
      };

      if (!response.ok || !payload.clientSecret) {
        if (payload.errorCode === 'invalid_amount') {
          setErrorMessage(t.invalidAmountError);
        } else if (payload.errorCode === 'service_unavailable') {
          setErrorMessage(t.stripeServiceUnavailable);
        } else {
          setErrorMessage(t.stripeInitFailed);
        }
        return;
      }

      // 3. Confirm payment using Deferred Intent mode; avoid redirect for standard cards
      const returnUrl = `${window.location.origin}/#support`;
      const confirmParams: { return_url: string; receipt_email?: string } = {
        return_url: returnUrl,
      };
      if (email.trim()) {
        confirmParams.receipt_email = email.trim();
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret: payload.clientSecret,
        confirmParams,
        redirect: 'if_required',
      });

      if (confirmError) {
        setErrorMessage(confirmError.message || t.stripePaymentDeclined);
        return;
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        onSuccess();
      }
    } catch {
      setErrorMessage(t.stripeNetworkError);
    } finally {
      setIsProcessing(false);
    }
  };

  const buttonLabel = t.payButton.replace('{amount}', String(amountEur));

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className={styles.checkoutForm}>
      <LinkAuthenticationElement onChange={(e) => setEmail(e.value.email)} />
      {visiblePaymentCount !== null && (
        <PaymentElement key={visiblePaymentCount} options={paymentElementOptions} />
      )}

      {errorMessage && (
        <div className={`${styles.statusBox} ${styles.statusError}`} role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isProcessing || !stripe || !elements || visiblePaymentCount === null}
        className={`${styles.primaryBtn} ${styles.fullWidthBtn}`}
      >
        {isProcessing ? (
          <>
            <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
            <span>{t.processingPayment}</span>
          </>
        ) : (
          <>
            <Lock size={16} aria-hidden="true" />
            <span>{buttonLabel}</span>
          </>
        )}
      </button>
    </form>
  );
}
