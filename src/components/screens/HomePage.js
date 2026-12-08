import { Link } from 'react-router-dom';
import { useDonations } from '../../context/DonationsContext';
import DonationCard from '../DonationCard';

export default function HomePage() {
  const { donations } = useDonations();
  const latest = donations.slice(0, 3);

  return (
    <div className="container py-4">
      <h1>Donations Board</h1>
      <p className="lead">Give what you no longer need to someone who does.</p>
      <p>{donations.length} donations posted so far.</p>
      <div className="d-flex gap-2 mb-4">
        <Link className="btn btn-primary" to="/Add_Donation">
          Add a donation
        </Link>
        <Link className="btn btn-outline-primary" to="/Donations_Search">
          Search donations
        </Link>
      </div>
      {latest.length > 0 && (
        <>
          <h2 className="h4">Latest donations</h2>
          <div className="row g-3">
            {latest.map((d) => (
              <div className="col-md-4" key={d.id}>
                <DonationCard donation={d} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
