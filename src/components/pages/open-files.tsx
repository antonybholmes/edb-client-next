import { API_XLSX_TO_JSON_URL } from '@/components/edb/edb'
import { AnnotationDataFrame } from '@/lib/dataframe/annotation-dataframe'
import { BaseDataFrame } from '@/lib/dataframe/base-dataframe'
import { DEFAULT_COLUMN_NAMES } from '@/lib/dataframe/base-table'
import { makeCell } from '@/lib/dataframe/cell'
import { DataFrame } from '@/lib/dataframe/dataframe'
import {
  DataFrameReader,
  type Delimiter,
} from '@/lib/dataframe/dataframe-reader'
import { DEFAULT_INDEX_NAME } from '@/lib/dataframe/series'
import { vfill } from '@/lib/fill'
import { httpFetch } from '@/lib/http/http-fetch'
import { range } from '@/lib/math/range'
import { textToLines } from '@/lib/text/lines'

export const XLSX_EXT = 'xlsx'

export interface ITable {
  data: string[][]
  indexNames: string[]
  index: string[][]
  columns: string[][]
}

export interface ITextFile {
  name: string
  ext: string
  content: Uint8Array
}

export function getFileExt(file: File | null): string {
  if (!file) {
    return ''
  }
  return file.name.split('.').pop() || ''
}

export type HumanReadableDelimiter = '<tab>' | '<comma>' | '<space>'

export function getHumanReadableDelimiter(
  file: File | null
): HumanReadableDelimiter {
  if (file && getFileExt(file) === 'csv') {
    return '<comma>'
  } else {
    return '<tab>'
  }
}

export function parseHumanReadableDelimiter(
  delimiter: string
): HumanReadableDelimiter {
  if (delimiter.includes('comma') || delimiter.includes(',')) {
    return '<comma>'
  } else if (delimiter.includes('space')) {
    return '<space>'
  } else {
    return '<tab>'
  }
}

export function humanReadableDelimiterToDelimiter(
  delimiter: HumanReadableDelimiter
): Delimiter {
  switch (delimiter) {
    case '<comma>':
      return ','
    case '<space>':
      return ' '
    default:
      return '\t'
  }
}

export interface IParseOptions {
  colNames?: number
  indexCols?: number
  skipRows?: number
  delimiter?: Delimiter
  keepDefaultNA?: boolean
  trimWhitespace?: boolean
}

export const DEFAULT_PARSE_OPTS: IParseOptions = {
  colNames: 1,
  indexCols: 1,
  skipRows: 0,
  delimiter: '\t',
  keepDefaultNA: false,
  trimWhitespace: true,
}

function getFileTypes(fileTypes: string[]) {
  return fileTypes
    .sort()
    .map((t) => `.${t}`)
    .join(', ')
}

export function arrayBufferToBytes(buffer: ArrayBuffer): Uint8Array {
  return new Uint8Array(buffer)
}

export async function fileToBase64(file: File): Promise<string> {
  return arrayBufferToBase64(await file.arrayBuffer()) //Buffer.from(buffer).toString('base64') //btoa(binaryString)
}

export async function arrayBufferToBase64(
  buffer: ArrayBuffer
): Promise<string> {
  return new Uint8Array(buffer).toBase64() //Buffer.from(buffer).toString('base64') //btoa(binaryString)
}

// export function arrayBufferToBase64Url(buffer: ArrayBuffer): string {
//   return arrayBufferToBase64(buffer)
//     .replace(/\+/g, '-')
//     .replace(/\//g, '_')
//     .replace(/=+$/, '')
// }

export async function fileToTextFile(file: File): Promise<ITextFile> {
  return {
    name: file.name,
    ext: getFileExt(file),
    content: await file.bytes(),
  }
}

interface IProps {
  message?: string
  //onOpenChange?: (message: string) => void
  onFileChange?: (files: FileList | [], message: string) => void
  dirMode?: boolean
  multiple?: boolean
  fileTypes?: string[] | undefined
}

/**
 * Create a file input dialog to open files. This function creates
 * an invisible file input element, configures it based on the provided options,
 * and programmatically triggers a click event to open the file selection dialog.
 * When files are selected or the dialog is canceled, the appropriate callback is invoked.
 * It is not a traditional React component, but rather a utility function that can be called to open the file dialog
 * since browsers do not allow programmatically opening file dialogs without user interaction.
 *
 * @param param0
 */
export function openFilesDialog({
  message = '',
  //onOpenChange,
  onFileChange,
  dirMode = false,
  multiple = true,
  fileTypes = ['txt', 'tsv', 'vst', 'xlsx'],
}: IProps) {
  const input = document.createElement('input')

  input.type = 'file'
  input.multiple = multiple
  input.accept = !dirMode ? getFileTypes(fileTypes) : ''

  input.onchange = () => {
    onFileChange?.(input.files ?? [], message)
    input.remove()
  }

  input.oncancel = () => {
    onFileChange?.([], message)
    input.remove()
  }

  input.click()

  // const ref = useRef<HTMLInputElement>(null)

  // // To force the file input to trigger on every click,
  // // even if the same file is selected multiple times,
  // // we append a random ID to the message.
  // // This way, the onFileChange callback will be
  // // triggered every time, and we can handle the file selection accordingly.
  // //const _message = useStableId(message)

  // // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // async function _onFileChange(e: ChangeEvent<HTMLInputElement>) {
  //   const { files } = e.target

  //   onFileChange?.(message, files ?? [])

  //   // force clear selection so we can keep selecting file if we want.
  //   e.target.value = ''
  // }

  // useEffect(() => {
  //   // finally able to cope with user canceling file selection.
  //   // We have to listen for the cancel event on the input element
  //   // and then trigger the onFileChange callback with null files
  //   // to indicate cancellation
  //   const handleCancel = () => {

  //     onFileChange?.(message, [])
  //   }

  //   ref.current?.addEventListener('cancel', handleCancel)

  //   return () => {
  //     ref.current?.removeEventListener('cancel', handleCancel)
  //   }
  // }, [message, onFileChange])

  // useEffect(() => {

  //   // simulate user clicking open button whenever open changes
  //   ref.current?.click()
  // }, [message])

  // return (
  //   <input
  //     id="file-open"
  //     ref={ref}
  //     type="file"
  //     className="hidden"
  //     onChange={_onFileChange}
  //     accept={!dirMode ? getFileTypes(fileTypes) : undefined}
  //     multiple={multiple}
  //   />
  // )
}

export async function readFile(file: File): Promise<string> {
  if (file.name.includes('xlsx')) {
    return await fileToBase64(file) //arrayBufferToBase64(await file.arrayBuffer())
  } else {
    return await file.text()
  }

  // return new Promise((resolve, reject) => {
  //   const reader = new FileReader()

  //   // Define error callback
  //   reader.onerror = (error) => reject(error)

  //   // Read the file as text (can be changed to readAsDataURL or others based on your needs)
  //   //reader.readAsText(file);

  //   if (file.name.includes('xlsx')) {
  //     reader.onload = (e) => {
  //       const result = e.target?.result

  //       if (result) {
  //         // since this seems to block rendering, delay by a second so that the
  //         // animation has time to start to indicate something is happening and
  //         // then finish processing the file

  //         const buffer: ArrayBuffer = result as ArrayBuffer

  //         resolve(arrayBufferToBase64(buffer))
  //       } else {
  //         reject('no data')
  //       }
  //     }

  //     reader.readAsArrayBuffer(file)
  //   } else {
  //     reader.onload = () => resolve(reader.result as string)

  //     reader.readAsText(file)
  //   }
  // })
}

export async function readFiles(files: FileList | File[]): Promise<string[]> {
  const fileContents = []

  // Loop through the files and read them one by one
  for (const file of files) {
    try {
      const content = await readFile(file) // Wait for each file to be read
      fileContents.push(content) // Add the content to the result array
    } catch (error) {
      console.error('Error reading file:', error)
    }
  }

  return fileContents // Return an array with all file contents
}

type TextFileResult = {
  success: boolean
  message?: string
  files: File[]
}

export async function onTextFileChange(
  files: File[] | FileList | null,
  result: (res: TextFileResult) => void
) {
  if (!files || files.length === 0) {
    result({ success: false, message: 'no files', files: [] })
    return
  }

  // force into a list of files since FileList is kinda useless
  const fileList = [...files]

  //const textFiles = await readFiles(fileList)

  // const ret: IBinaryFileOpen[] = []

  // for (const file of files) {
  //   ret.push({
  //     name: file.name,
  //     content: await file.bytes(),
  //     ext: file.name.split('.').pop() || '',
  //   })
  // }

  result({ success: true, message: '', files: fileList })
}

/**
 * Handle pasted text as a text file. The easiest way to integrate pasted text
 * into the file handling system is to treat it as a text file and pass it through
 * the same processing pipeline as other text files.
 *
 * @param text
 * @param result
 * @returns
 */
export async function pasteTextAsFiles(
  text: string,
  result: (res: TextFileResult) => void
) {
  if (!text) {
    result({ success: false, message: 'no files', files: [] })
    return
  }

  // const file: File = {
  //   name: 'pasted.txt',
  //   content: new TextEncoder().encode(text),
  //   type: 'txt',
  // }

  result({
    success: true,
    message: '',
    files: [new File([text], 'pasted.txt', { type: 'text/plain' })],
  })
}

// type BinaryFileResult = {
//   success: boolean
//   message?: string
//   files: File[]
// }

// export function onBinaryFileChange(
//   files: File[] | FileList | null,
//   result: (res: BinaryFileResult) => void
// ) {
//   if (!files || files.length === 0) {
//     result({ success: false, message: 'no files', files: [] })
//     return
//   }

//   const file = files[0]!
//   const name = file.name

//   try {
//     const fileReader = new FileReader()

//     fileReader.onload = (e) => {
//       const bufferRes = e.target?.result

//       if (bufferRes) {
//         // since this seems to block rendering, delay by a second so that the
//         // animation has time to start to indicate something is happening and
//         // then finish processing the file

//         const buffer: ArrayBuffer = bufferRes as ArrayBuffer

//         const data = arrayBufferToBytes(buffer)

//         result({
//           success: true,
//           files: [{ name, content: data, ext: name.split('.').pop() || '' }],
//         })
//       }
//     }

//     fileReader.readAsArrayBuffer(file)
//   } catch (err) {
//     if (err instanceof Error) {
//       result({ success: false, message: err.message, files: [] })
//     }
//   }
// }

interface IFilesToDataFrameProps {
  parseOpts?: IParseOptions
  onSuccess?: (tables: AnnotationDataFrame[]) => void
  onError?: (message: string, files: File[]) => void
}
/**
 * Convert text files to dataframes.
 *
 * @param files
 * @param options parsing options
 * @param historyDispatch push dataframes to UI history
 * @returns
 */
export async function filesToDataFrames(
  files: File[],
  options: IFilesToDataFrameProps = {}
) {
  const { parseOpts, onSuccess, onError } = options

  if (files.length === 0) {
    options?.onError?.('no files', files)
    return
  }

  const {
    indexCols = 1,
    colNames = 1,
    keepDefaultNA = false,
    skipRows = 0,
    trimWhitespace = true,
  } = {
    ...parseOpts,
  }

  // colNames: 1,
  // indexCols: 1,
  // skipRows: 0,
  // delimiter: '\t',
  // keepDefaultNA: false,

  const tables: AnnotationDataFrame[] = []

  try {
    for (const file of files) {
      const name = file.name
      const ext = getFileExt(file)
      const isBed = name.endsWith('bed')

      let table: AnnotationDataFrame | null = null

      if (ext.includes(XLSX_EXT) || file.name.includes(XLSX_EXT)) {
        const form = new FormData()
        form.append('file', file)

        form.append(
          'metadata',
          JSON.stringify({
            indexes: indexCols,
            headers: colNames,
            skipRows,
            trimWhitespace,
          })
        )

        const res = await httpFetch.postJson<{
          data: {
            table: ITable
          }
        }>(API_XLSX_TO_JSON_URL, {
          body: form,
        })

        const t = res.data.table

        // try some type conversion on the raw data
        const data = t.data.map((row: string[]) =>
          row.map((c) => makeCell(c, keepDefaultNA))
        )

        let rowIndex: BaseDataFrame | undefined = undefined

        if (t.index.length > 0) {
          const columns =
            t.indexNames.length > 0
              ? t.indexNames
              : range(indexCols).map((i) => `${DEFAULT_INDEX_NAME} ${i + 1}`)

          rowIndex = new DataFrame({
            data: t.index.map((row: string[]) =>
              row.map((c) => makeCell(c, keepDefaultNA))
            ),
            columns,
          })
        }

        let colIndex: BaseDataFrame | undefined = undefined

        if (t.columns.length > 0) {
          colIndex = new DataFrame({
            data: t.columns.map((col: string[]) =>
              col.map((c) => makeCell(c, keepDefaultNA))
            ),
            columns: [DEFAULT_COLUMN_NAMES],
          })
        }

        table = new AnnotationDataFrame({
          data,
          rowObs: rowIndex,
          colVars: colIndex,
          name,
        })
      } else {
        // regular text so we can parse in browser

        const text = await file.text()

        const lines = textToLines(text)

        const sep = name.endsWith('csv') ? ',' : '\t'

        table = new DataFrameReader()
          .delimiter(sep)
          .keepDefaultNA(keepDefaultNA)
          .trimWhitespace(trimWhitespace)
          .colNames(isBed ? 0 : colNames)
          .indexCols(isBed ? 0 : indexCols)
          .read(lines)
          .setName(name)
      }

      if (isBed) {
        table = table.setColNames([
          ...['chr', 'start', 'end'],
          //...range(table.shape[1] - 3).map(i => `data ${i + 1}`),
          ...vfill('', table.shape[1] - 3),
        ])
      }

      if (table) {
        tables.push(table)
      }
    }

    onSuccess?.(tables)
  } catch (err) {
    console.log(err)

    if (err instanceof Error) {
      onError?.(err.message, files)
    }
  }
}
