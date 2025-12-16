import { ringImageUrls, ringReference, ringStoneDefaults } from './ringData';

export { ringImageUrls, ringReference, ringStoneDefaults };

export function generateRingRef(ringModel, orderDate, dailyCount) {
  const date = new Date(orderDate);
  const ddmm = ("0" + date.getDate()).slice(-2) + ("0" + (date.getMonth() + 1)).slice(-2);
  return ringReference[ringModel].slice(0, 3) + "/" + ddmm + ("0" + (dailyCount + 1)).slice(-2);
}

export function getImageUrl(ringModel) {
  return ringImageUrls[ringModel];
}

// Remove accents and normalize
export function normalizeText(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Extract ring size and stone from variant title like "10 / Amatista"
export function extractSizeAndStone(variantTitle, ring_model, coating) {
  const parts = variantTitle?.split('/') || [];
  const ring_size = parts[0]?.trim() || '-';
  let ring_stone = parts[1]?.trim() || '';

  if (!ring_stone && ring_model && coating) {
    const count = ringStoneDefaults[ring_model]?.count || 0;
    const coatingKey = coating.toLowerCase();
    const defaults = ringStoneDefaults[ring_model]?.[coatingKey] || [];
    if (count === 1) {
      ring_stone = defaults[0] || '';
    } else if (count === 2) {
      ring_stone = defaults.join(' & ');
    }
  }

  return { ring_size, ring_stone };
}
