
const Stripe = require('stripe');

module.exports = async function (req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  try {
    const stripe = new Stripe(
      process.env.STRIPE_SECRET_KEY
    );

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',

      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: 'T&T 26 — Доступ в закрытый клуб'
            },
            unit_amount: 500
          },
          quantity: 1
        }
      ],

      success_url:
        `${process.env.SITE_URL}/success.html`,

      cancel_url:
        `${process.env.SITE_URL}/`
    });

    return res.status(200).json({
      url: session.url
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Не удалось создать платёж'
    });
  }
};
