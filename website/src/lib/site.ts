/** Verified company / contact details (Raslordeck Limited / store developer records). */
export const COMPANY = {
  legalName: 'Raslordeck Limited',
  displayName: 'Rodwork',
  addressLine: '10 Ada George Road, Port Harcourt 500102, Rivers, Nigeria',
  supportPhone: '+2347047600008',
  supportEmail: 'support@rodworkapp.com',
  officePhone: '+2349131271958',
} as const

/**
 * Store destinations supplied by PO.
 * CRITICAL: Public listings currently resolve to Rodnav (ride/delivery), not Rodwork.
 * Kept as functional links per PO instruction; replace when Rodwork listings go live.
 */
export const STORE = {
  playUrl: 'https://play.google.com/store/apps/details?id=com.rodnav.userapp',
  appStoreUrl: 'https://apps.apple.com/app/id6747028070',
  playPackage: 'com.rodnav.userapp',
  appStoreId: '6747028070',
} as const

export const SITE = {
  origin: 'https://rodworkapp.com',
  titleDefault: 'Rodwork — Find local providers. Call directly.',
  descriptionDefault:
    'Rodwork helps people in Nigeria discover local service providers nearby and call them directly — by voice or text.',
} as const
