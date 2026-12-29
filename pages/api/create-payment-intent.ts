import type { NextApiRequest, NextApiResponse } from 'next';
import { getStripeClient } from '../../lib/stripe';
import { parseDonationAmount } from '../../lib/validation';
import type { PaymentIntentErrorResponse } from '../../types';

type ResponseBody = { clientSecret: string } | PaymentIntentErrorResponse;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseBody>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      errorCode: 'method_not_allowed',
      message: 'Method Not Allowed',
    });
  }

  const stripe = getStripeClient();
  if (!stripe) {
    return res.status(503).json({
      errorCode: 'service_unavailable',
      message: 'Stripe payment service is not configured.',
    });
  }

  const amountEur = parseDonationAmount(req.body?.amount);
  if (amountEur === null) {
    return res.status(400).json({
      errorCode: 'invalid_amount',
      message: 'Amount must be a whole integer between 1 and 500 EUR.',
    });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountEur * 100,
      currency: 'eur',
      description: 'Support for creator Bahoz',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    if (!paymentIntent.client_secret) {
      return res.status(500).json({
        errorCode: 'payment_init_failed',
        message: 'Failed to create payment intent.',
      });
    }

    return res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error('Stripe PaymentIntent error:', error);
    return res.status(500).json({
      errorCode: 'payment_init_failed',
      message: 'Failed to create payment intent.',
    });
  }
}
