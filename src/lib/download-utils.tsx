import { MIME_JSON } from './http/urls'

export function downloadJson(data: unknown, file: string = 'data.json') {
  const s = JSON.stringify(data, null, 2)

  downloadBlob(s, file, MIME_JSON)
}

export function downloadBlob(
  data: string,
  file: string = 'data.txt',
  mime: string = 'text/plain'
) {
  const blob = new Blob([data], { type: mime })

  const url = URL.createObjectURL(blob)

  download(url, file)
}

// Downloads a file from a given URL with the specified filename
// by creating a temporary anchor element and triggering a click event
export function download(url: string, file: string = 'file.txt') {
  const link = document.createElement('a')
  link.href = url
  link.download = file
  //link.target = '_blank'
  //link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
