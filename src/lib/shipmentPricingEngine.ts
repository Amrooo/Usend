export interface FreightBreakdownInput {
  courierId: string;
  userRole?: string;
  shipmentType?: 'domestic' | 'international';
  weightKg: number;
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
  distanceKm?: number;
  originEmirate?: string;
  destEmirate?: string;
  isExpress?: boolean;
  isRemoteArea?: boolean;
  courierConfigs?: Record<string, any>;
  settings?: Record<string, any>;
}

export interface FreightBreakdownResult {
  baseFee: number;
  weightFee: number;
  expressFee: number;
  routeFee: number;
  distanceFee: number;
  remoteFee: number;
  subtotal: number;
  vat: number;
  total: number;
  isEligible: boolean;
  ineligibilityReason: string | null;
}

export function calculateFreightBreakdown(input: FreightBreakdownInput): FreightBreakdownResult {
  const {
    courierId,
    userRole = 'guest',
    weightKg,
    lengthCm = 20,
    widthCm = 20,
    heightCm = 20,
    distanceKm = 12,
    originEmirate = '',
    destEmirate = '',
    isExpress = false,
    isRemoteArea = false,
    courierConfigs = {},
    settings = {},
  } = input;

  const id = courierId.toLowerCase();
  const cfg = courierConfigs?.[id] || {};
  const volumetricWeight = (lengthCm * widthCm * heightCm) / 5000;
  const effectiveWeight = Math.max(weightKg || 1, volumetricWeight, 0.5);
  const isInterEmirate =
    Boolean(originEmirate && destEmirate) &&
    originEmirate.toLowerCase().trim() !== destEmirate.toLowerCase().trim();

  const isMerchant = userRole === 'merchant' || userRole === 'admin';
  const vatRate = typeof settings?.vatRate === 'number' ? settings.vatRate : 0.05;

  let baseFee = 18;
  let perKg = 2;
  let expressFee = isExpress ? 12 : 0;
  let routeFee = isInterEmirate ? 6 : 0;
  let distanceFee = 0;
  let remoteFee = isRemoteArea ? 25 : 0;
  let isEligible = true;
  let ineligibilityReason: string | null = null;

  if (id === 'noon') {
    baseFee = Number(cfg.baseRate ?? 14);
    perKg = Number(cfg.perKgRate ?? 1.5);
    distanceFee = distanceKm > 10 ? Math.round((distanceKm - 10) * 0.5) : 0;
    routeFee = 0;
    if (isInterEmirate) {
      isEligible = false;
      ineligibilityReason = 'Noon RoD bike courier available intra-emirate only (e.g. Dubai to Dubai)';
    } else if (effectiveWeight > 15) {
      isEligible = false;
      ineligibilityReason = 'Noon RoD supports parcels up to 15 kg';
    }
  } else if (id === 'aramex') {
    baseFee = Number(cfg.baseRate ?? 20);
    perKg = Number(cfg.perKgRate ?? 2.5);
    routeFee = isInterEmirate ? 8 : 0;
  } else if (id === 'dhl') {
    baseFee = Number(cfg.baseRate ?? 32);
    perKg = Number(cfg.perKgRate ?? 4);
  } else if (id === 'fedex') {
    baseFee = Number(cfg.baseRate ?? 30);
    perKg = Number(cfg.perKgRate ?? 3.5);
  }

  if (isMerchant) {
    baseFee = Math.round(baseFee * 0.85 * 100) / 100;
  }

  const extraKg = Math.max(0, Math.ceil(effectiveWeight - 1));
  const weightFee = Math.round(extraKg * perKg * 100) / 100;
  const subtotal = baseFee + weightFee + expressFee + routeFee + distanceFee + remoteFee;
  const vat = Math.round(subtotal * vatRate * 100) / 100;
  const total = Math.round((subtotal + vat) * 100) / 100;

  return {
    baseFee,
    weightFee,
    expressFee,
    routeFee,
    distanceFee,
    remoteFee,
    subtotal,
    vat,
    total,
    isEligible,
    ineligibilityReason,
  };
}
