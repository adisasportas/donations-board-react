import { useState } from 'react';

export default function ContactUs() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="container py-4">
        <h1>Thank you!</h1>
        <p>Your message was received.</p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h1>Contact us</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input className="form-control mb-3" id="name" required />
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input className="form-control mb-3" id="email" type="email" required />
        <label className="form-label" htmlFor="message">
          Message
        </label>
        <textarea className="form-control mb-3" id="message" required />
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </form>
    </div>
  );
}
