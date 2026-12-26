const REMOTE_UAE_KEYWORDS = [
  'liwa',
  'madinat zayed',
  'ghayathi',
  'ruwais',
  'sila',
  'delma',
  'hatta',
  'al quaa',
  'sweihan',
  'al wagan',
  'al fqa',
  'remah',
  'al dhafra',
  'western region',
  'sir bani yas',
];

export interface RemoteAreaResult {
  isRemote: boolean;
  surchargeAed: number;
  matchedZone?: string;
}

export function isUaeRemoteArea(location?: string): RemoteAreaResult {
  if (!location) return { isRemote: false, surchargeAed: 0 };
  const normalized = location.toLowerCase().trim();
  const match = REMOTE_UAE_KEYWORDS.find((kw) => normalized.includes(kw));
  if (match) {
    return { isRemote: true, surchargeAed: 25, matchedZone: match };
  }
  return { isRemote: false, surchargeAed: 0 };
}
