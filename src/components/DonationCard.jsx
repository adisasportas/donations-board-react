export default function DonationCard({ donation, onRemove }) {
  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{donation.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {donation.category} · {donation.city}
        </h6>
        {donation.description && <p className="card-text">{donation.description}</p>}
        <p className="card-text small">Contact: {donation.contact}</p>
        {onRemove && (
          <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(donation.id)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
