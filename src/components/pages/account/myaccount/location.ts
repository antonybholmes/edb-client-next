export function getShortTimeZoneName(ianaTimezone: string, now: Date) {
  const shortName = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    timeZoneName: 'short',
  })
    .formatToParts(now)
    .find((part) => part.type === 'timeZoneName').value
  return shortName
}

export function getCurrentTimeZoneShortName(ianaTimezone: string) {
  return getShortTimeZoneName(ianaTimezone, new Date())
}

export function getShortOffset(ianaTimezone: string, now: Date) {
  const offset = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    timeZoneName: 'shortOffset',
  })
    .formatToParts(now)
    .find((part) => part.type === 'timeZoneName').value
  return offset
}

export function getCurrentShortOffset(ianaTimezone: string) {
  return getShortOffset(ianaTimezone, new Date())
}

export function getLongTimeZoneName(ianaTimezone: string, now: Date) {
  const longName = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    timeZoneName: 'long',
  })
    .formatToParts(now)
    .find((part) => part.type === 'timeZoneName').value
  return longName
}

export function getCurrentLongTimeZoneName(ianaTimezone: string) {
  return getLongTimeZoneName(ianaTimezone, new Date())
}

export function getCountryName(isoCountryCode: string) {
  if (!isoCountryCode) {
    return ''
  }

  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(isoCountryCode)
  } catch {
    return ''
  }
}
