import { useState } from 'react'
import { assets } from '../../assets/assets_frontend/assets'
import './pay.css'

const paymentMethods = [
  { id: 'stripe', name: 'Stripe', logo: assets.stripe_logo, description: 'Card checkout demo' },
  { id: 'razorpay', name: 'Razorpay', logo: assets.razorpay_logo, description: 'Secure checkout demo' },
]

const Pay = ({ amount, doctor, date, time, onBack, onSuccess }) => {
  const [method, setMethod] = useState('stripe')
  const [processing, setProcessing] = useState(false)

  const simulatePayment = () => {
    setProcessing(true)
    window.setTimeout(() => {
      setProcessing(false)
      onSuccess?.({
        method,
        transactionId: `DEMO-${Date.now()}`,
        paidAt: new Date().toISOString(),
        status: 'demo',
      })
    }, 650)
  }

  return (
    <section className="payment-page">
      <div className="payment-heading">
        <span className="eyebrow">Almost there</span>
        <h2>Complete your booking</h2>
        <p>Choose a checkout demo to finish your appointment reservation.</p>
      </div>

      <div className="payment-layout">
        <div className="payment-main">
          <div className="payment-demo-notice" role="note">
            <span className="payment-notice-icon" aria-hidden="true">i</span>
            <span><strong>Demo payment only</strong><small>This preview does not connect to a payment provider and will not charge you.</small></span>
          </div>

          <section className="payment-method-card">
            <div className="payment-section-heading">
              <span className="payment-step-number">01</span>
              <span><strong>Choose a payment option</strong><small>Select the checkout preview you want to simulate.</small></span>
            </div>
            <div className="payment-methods">
              {paymentMethods.map((item) => (
                <button
                  aria-pressed={method === item.id}
                  className={`payment-method${method === item.id ? ' selected' : ''}`}
                  key={item.id}
                  onClick={() => setMethod(item.id)}
                  type="button"
                >
                  <span className="payment-radio" aria-hidden="true" />
                  <img alt={item.name} src={item.logo} />
                  <span className="payment-method-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
                  <span className="payment-demo-tag">DEMO</span>
                </button>
              ))}
            </div>
          </section>

          <div className="payment-security-note">
            <span aria-hidden="true">✓</span>
            No card number or banking information is collected in this demo.
          </div>
        </div>

        <aside className="payment-summary">
          <span className="eyebrow">Booking summary</span>
          <h3>Appointment details</h3>
          <div className="payment-doctor">
            <img alt="" src={doctor.image} />
            <span><strong>{doctor.name}</strong><small>{doctor.speciality}</small></span>
          </div>
          <div className="payment-summary-line"><span>Date</span><strong>{date}</strong></div>
          <div className="payment-summary-line"><span>Time</span><strong>{time}</strong></div>
          <div className="payment-total"><span>Total due</span><strong>${amount}</strong></div>
          <button className="button button-primary payment-submit" disabled={processing} onClick={simulatePayment} type="button">
            {processing ? 'Completing demo…' : `Simulate ${method === 'stripe' ? 'Stripe' : 'Razorpay'} checkout`}
            {!processing ? <span aria-hidden="true">→</span> : null}
          </button>
          <button className="text-button payment-back" disabled={processing} onClick={onBack} type="button">← Back to appointment details</button>
          <p className="payment-disclaimer">Demo only. No real payment is made.</p>
        </aside>
      </div>
    </section>
  )
}

export default Pay
