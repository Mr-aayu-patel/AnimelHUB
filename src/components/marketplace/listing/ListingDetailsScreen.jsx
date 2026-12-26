import { useState } from 'react';
import { formatINR } from '../../../data/marketplaceData';
import { HeartIcon, MessageIcon } from '../shared/Icons';
import ListingGallery from './ListingGallery';
import ListingInfoCards from './ListingInfoCards';
import { EmptyState, PageIntro } from '../shared';

export default function ListingDetailsScreen({
  listing,
  isSaved,
  onToggleSave,
  onContactSeller,
  onBuyNow,
}) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!listing) {
    return (
      <EmptyState
        title="No listing selected"
        description="Select an animal or product from Home or Search to view details."
      />
    );
  }

  return (
    <>
      <PageIntro
        title={listing.title}
        subtitle="Detailed animal/product information"
      />

      <div className="ah-detail-layout">
        <ListingGallery
          listing={listing}
          activePhotoIdx={activePhotoIdx}
          onSelectPhoto={setActivePhotoIdx}
        />

        <div className="ah-detail-sidebar">
          <ListingInfoCards listing={listing} />

          <section className="ah-card">
            <h2>Actions</h2>
            <div className="ah-btn-row">
              <button
                type="button"
                className={`ah-btn ${isSaved ? 'ah-btn--secondary' : 'ah-btn--outline'}`}
                onClick={() => onToggleSave(listing.id)}
              >
                <HeartIcon size={17} filled={isSaved} />
                {isSaved ? 'Saved' : 'Save listing'}
              </button>
              <button
                type="button"
                className="ah-btn ah-btn--outline"
                onClick={() => onContactSeller(listing)}
              >
                <MessageIcon size={17} />
                Contact seller
              </button>
            </div>
            <button
              type="button"
              className="ah-btn ah-btn--primary"
              onClick={() => onBuyNow(listing)}
            >
              Buy / Make offer • {formatINR(listing.price)}
            </button>
          </section>
        </div>
      </div>
    </>
  );
}
