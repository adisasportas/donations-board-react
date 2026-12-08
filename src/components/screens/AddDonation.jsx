import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDonations } from '../../context/DonationsContext';
import { CATEGORIES, validateDonation } from '../../utils/donations';

const EMPTY_FORM = { title: '', category: '', city: '', description: '', contact: '' };

export default function AddDonation() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);
  const { addDonation } = useDonations();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validateDonation(form);
    if (message) {
      setError(message);
      return;
    }
    addDonation({
      ...form,
      title: form.title.trim(),
      city: form.city.trim(),
      contact: form.contact.trim(),
    });
    navigate('/Donations_Search');
  };

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h1>Add a donation</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          className="form-control mb-3"
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
        />

        <label className="form-label" htmlFor="category">
          Category
        </label>
        <select
          className="form-select mb-3"
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Choose...</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <label className="form-label" htmlFor="city">
          City
        </label>
        <input
          className="form-control mb-3"
          id="city"
          name="city"
          value={form.city}
          onChange={handleChange}
        />

        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          className="form-control mb-3"
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        <label className="form-label" htmlFor="contact">
          Contact (phone or email)
        </label>
        <input
          className="form-control mb-3"
          id="contact"
          name="contact"
          value={form.contact}
          onChange={handleChange}
        />

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <button className="btn btn-primary" type="submit">
          Publish
        </button>
      </form>
    </div>
  );
}
