import { useMemo, useState } from 'react';
import { useDonations } from '../../context/DonationsContext';
import { CATEGORIES, filterDonations } from '../../utils/donations';
import DonationCard from '../DonationCard';

export default function DonationsSearch() {
  const { donations, removeDonation } = useDonations();
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');

  const results = useMemo(
    () => filterDonations(donations, text, category),
    [donations, text, category]
  );

  return (
    <div className="container py-4">
      <h1>Search donations</h1>
      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search by title, description or city"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      {results.length === 0 ? (
        <p>No donations found.</p>
      ) : (
        <div className="row g-3">
          {results.map((d) => (
            <div className="col-md-4" key={d.id}>
              <DonationCard donation={d} onRemove={removeDonation} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
