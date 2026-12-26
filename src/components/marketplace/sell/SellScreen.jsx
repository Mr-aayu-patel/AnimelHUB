import { useState } from 'react';
import SellBasicInfoSection from './SellBasicInfoSection';
import SellMediaSection from './SellMediaSection';
import SellPreviewCard from './SellPreviewCard';
import {
  MAX_SELL_IMAGES,
  buildInitialForm,
  buildListingPayload,
  validateSellForm,
} from './sellHelpers';
import { useSellImages } from './useSellImages';
import { FeedbackBanner, PageIntro, SegmentedTabs } from '../shared';

const SELL_KIND_TABS = [
  { id: 'animal', label: 'Sell Animal' },
  { id: 'product', label: 'Sell Product' },
];

export default function SellScreen({
  initialKind = 'animal',
  editingListing = null,
  submitting = false,
  onPublish,
  onCancelEdit,
}) {
  const [kind, setKind] = useState(editingListing?.kind || initialKind);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [form, setForm] = useState(() => buildInitialForm(editingListing, initialKind));
  const [error, setError] = useState('');

  const {
    existingImages,
    newFiles,
    firstPreviewUrl,
    handleFilePick,
    removeExistingImage,
    removeNewFile,
  } = useSellImages(editingListing, setError);

  const switchKind = (nextKind) => {
    setKind(nextKind);
    setPreviewOpen(false);
    setForm((prev) => ({
      ...prev,
      category: nextKind === 'product' ? 'products' : 'livestock',
      subcategory: nextKind === 'product' ? 'Feed & nutrition' : 'Cows & buffalo',
      emoji: nextKind === 'product' ? '🌾' : '🐄',
    }));
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateSellForm(form, kind);
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = buildListingPayload({
      form,
      kind,
      editingListing,
      existingImages,
    });
    await onPublish(payload, newFiles.map((item) => item.file));
  };

  return (
    <>
      <PageIntro
        title={editingListing ? 'Edit listing' : kind === 'animal' ? 'Sell animal' : 'Sell product'}
        subtitle={kind === 'animal' ? 'Create a new listing' : 'List animal-related products'}
      />

      {!editingListing && (
        <SegmentedTabs
          options={SELL_KIND_TABS}
          value={kind}
          onChange={switchKind}
          ariaLabel="Listing type"
        />
      )}

      <form className="ah-form" onSubmit={handleSubmit}>
        <SellBasicInfoSection kind={kind} form={form} onUpdateField={updateField} />

        <SellMediaSection
          kind={kind}
          form={form}
          maxImages={MAX_SELL_IMAGES}
          existingImages={existingImages}
          newFiles={newFiles}
          onFilePick={handleFilePick}
          onRemoveExisting={removeExistingImage}
          onRemoveNew={removeNewFile}
          onUpdateField={updateField}
        />

        {previewOpen && <SellPreviewCard form={form} previewUrl={firstPreviewUrl} />}

        <FeedbackBanner message={error} />

        <section className="ah-card">
          <h2>Publish</h2>
          <div className="ah-btn-row">
            <button
              type="button"
              className="ah-btn ah-btn--outline"
              onClick={() => setPreviewOpen((prev) => !prev)}
            >
              {previewOpen ? 'Hide preview' : 'Preview listing'}
            </button>
            <button type="submit" className="ah-btn ah-btn--primary" disabled={submitting}>
              {submitting
                ? 'Saving…'
                : editingListing
                  ? 'Save changes'
                  : kind === 'animal'
                    ? 'Publish listing'
                    : 'Publish product'}
            </button>
          </div>
          {editingListing && (
            <button type="button" className="ah-btn ah-btn--outline" onClick={onCancelEdit}>
              Cancel editing
            </button>
          )}
        </section>
      </form>
    </>
  );
}
