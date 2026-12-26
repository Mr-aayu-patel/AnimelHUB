export const MAX_SELL_IMAGES = 4;
export const MAX_SELL_IMAGE_BYTES = 5 * 1024 * 1024;

export function buildInitialForm(editingListing, initialKind) {
  return {
    title: editingListing?.title || '',
    category:
      editingListing?.category ||
      (initialKind === 'product' ? 'products' : 'livestock'),
    subcategory:
      editingListing?.subcategory ||
      (initialKind === 'product' ? 'Feed & nutrition' : 'Cows & buffalo'),
    breed: editingListing?.breed || '',
    age: editingListing?.age || '',
    gender: editingListing?.gender || 'Female',
    condition:
      editingListing?.condition ||
      (initialKind === 'product' ? 'Fresh stock' : 'Healthy & vaccinated'),
    quantity: editingListing?.quantity || '50 kg bag',
    price: editingListing?.price ? String(editingListing.price) : '',
    location: editingListing?.location || 'Nashik, MH',
    delivery: editingListing?.delivery || 'Pickup & local delivery',
    sellerName: editingListing?.sellerName || 'My Farm Store',
    description: editingListing?.description || '',
    emoji: editingListing?.emoji || (initialKind === 'product' ? '🌾' : '🐄'),
  };
}

export function validateSellForm(form, kind) {
  if (!form.title.trim()) {
    return kind === 'animal'
      ? 'Please enter an animal title/type.'
      : 'Please enter a product name.';
  }
  if (!form.price || Number(form.price) <= 0) {
    return 'Please enter a valid price greater than 0.';
  }
  if (!form.location.trim()) {
    return 'Please set a pickup or listing location.';
  }
  return '';
}

export function buildListingPayload({ form, kind, editingListing, existingImages }) {
  return {
    id: editingListing?.id,
    kind,
    category: kind === 'product' ? 'products' : form.category,
    subcategory: form.subcategory,
    title: form.title.trim(),
    subtitle:
      editingListing?.subtitle ||
      (kind === 'product' ? form.quantity : 'Local seller'),
    emoji: form.emoji,
    price: Number(form.price),
    location: form.location.trim(),
    availability:
      kind === 'product' ? `${form.quantity} available` : 'Available now',
    breed: kind === 'animal' ? form.breed || 'Local breed' : undefined,
    age: kind === 'animal' ? form.age || 'N/A' : undefined,
    gender: kind === 'animal' ? form.gender : undefined,
    quantity: kind === 'product' ? form.quantity : undefined,
    condition: form.condition || 'Good',
    delivery: form.delivery,
    description:
      form.description.trim() ||
      (kind === 'product'
        ? `Quality ${form.title.trim()} available via ${form.delivery.toLowerCase()}.`
        : `Healthy ${form.title.trim()} listed by ${form.sellerName}.`),
    sellerName: form.sellerName.trim() || 'Animal-Hub Seller',
    existingImageIds: existingImages.map((item) => item.id),
  };
}
