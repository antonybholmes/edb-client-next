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
import { QueryBuilder } from '@/lib/http/query'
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

export type HumanReadableDelimiter = '<tab>' | '<comma>' | '<space>'

/**
 * Get the file extension from a given file.
 * @param file The file for which to determine the extension.
 * @returns The file extension as a string, or an empty string if the file is null or has no extension.
 */
export function getFileExt(file: File | null): string {
  if (!file) {
    return ''
  }
  return file.name.split('.').pop() || ''
}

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

// export function arrayBufferToBytes(buffer: ArrayBuffer): Uint8Array {
//   return new Uint8Array(buffer)
// }

// export async function fileToBase64(file: File): Promise<string> {
//   return arrayBufferToBase64(await file.arrayBuffer()) //Buffer.from(buffer).toString('base64') //btoa(binaryString)
// }

// export async function arrayBufferToBase64(
//   buffer: ArrayBuffer
// ): Promise<string> {
//   return new Uint8Array(buffer).toBase64() //Buffer.from(buffer).toString('base64') //btoa(binaryString)
// }

// export function arrayBufferToBase64Url(buffer: ArrayBuffer): string {
//   return arrayBufferToBase64(buffer)
//     .replace(/\+/g, '-')
//     .replace(/\//g, '_')
//     .replace(/=+$/, '')
// }

/**
 * Convert a File object to an ITextFile object containing its name, extension, and content as a string.
 * This is for use when files need to be passed into functions or components that do not support async.
 * @param file
 * @returns
 */
export async function fileToTextFile(file: File): Promise<ITextFile> {
  return {
    name: file.name,
    ext: getFileExt(file),
    content: await file.bytes(),
  }
}

/**
 * Convert an array of File objects to an array of ITextFile objects.
 * @param files
 * @returns
 */
export async function fileToTextFiles(files: File[]): Promise<ITextFile[]> {
  const ret: ITextFile[] = []

  for (const file of files) {
    ret.push(await fileToTextFile(file))
  }

  return ret
}

interface IProps {
  message?: string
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

  result({ success: true, message: '', files: [...files] })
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

        const params = new QueryBuilder()
        params.append('indexes', indexCols)
        params.append('headers', colNames)
        params.append('skipRows', skipRows)
        params.append('trimWhitespace', trimWhitespace)

        const url = `${API_XLSX_TO_JSON_URL}${params.toURL()}`

        const res = await httpFetch.postJson<{
          data: {
            table: ITable
          }
        }>(url, {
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
