export function parseUserAgent(ua = navigator.userAgent) {
  // 1. Determine Device Type
  const isMobile =
    /Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
  const isTablet =
    /iPad|Tablet|PlayBook|Silk/i.test(ua) ||
    (/Android/i.test(ua) && !/Mobi/i.test(ua))
  const device = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop'

  // 2. Determine Operating System
  let os = 'Unknown OS'
  if (/Windows NT 10\.0/i.test(ua)) os = 'Windows 10/11'
  else if (/Windows/i.test(ua)) os = 'Windows'
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS'
  else if (/Mac OS X/i.test(ua)) os = 'macOS'
  else if (/Android/i.test(ua)) os = 'Android'
  else if (/CrOS/i.test(ua)) os = 'ChromeOS'
  else if (/Linux/i.test(ua)) os = 'Linux'

  // 3. Determine Browser (Order matters due to overlapping tokens)
  let browser = 'Unknown Browser'
  if (/Edg\//i.test(ua)) browser = 'Edge'
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera'
  else if (/Firefox\//i.test(ua)) browser = 'Firefox'
  else if (/Chrome\//i.test(ua)) browser = 'Chrome'
  else if (/Safari\//i.test(ua)) browser = 'Safari'

  return {
    device,
    os,
    browser,
    summary: `${browser} on ${os} (${device})`,
  }
}
