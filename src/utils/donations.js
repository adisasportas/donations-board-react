export const CATEGORIES = [
  'Clothing',
  'Food',
  'Furniture',
  'Electronics',
  'Books',
  'Toys',
  'Other',
];

/** Returns an error message, or null when the donation is valid. */
export function validateDonation({ title, category, city, contact }) {
  if (!title.trim()) return 'Please enter a title';
  if (!CATEGORIES.includes(category)) return 'Please choose a category';
  if (!city.trim()) return 'Please enter a city';
  if (!contact.trim()) return 'Please enter contact details';
  return null;
}

/** Filters by free text (title, description, city) and optional category. */
export function filterDonations(donations, text, category) {
  const term = text.trim().toLowerCase();
  return donations.filter((d) => {
    const matchesText =
      !term || [d.title, d.description, d.city].some((v) => v.toLowerCase().includes(term));
    const matchesCategory = !category || d.category === category;
    return matchesText && matchesCategory;
  });
}
