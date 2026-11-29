type ParamPrimitive = string | number | boolean | Date | null | undefined
type ParamValue = ParamPrimitive | ParamPrimitive[]

/**
 * A light wrapper around URLSearchParams for building query strings
 * but supports typed values like numbers, booleans, and dates.
 */
export class QueryBuilder {
  private params = new URLSearchParams()

  constructor(init?: Record<string, ParamValue>) {
    if (init) {
      this.appendAll(init)
    }
  }

  append(key: string, value: ParamValue): this {
    if (value === undefined || value === null || value === '') {
      return this // Omit so Gin's `default=` tag triggers
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        this.append(key, item) // Produces ?key=a&key=b for Gin slices
      }
      return this
    }

    if (value instanceof Date) {
      this.params.append(key, value.toISOString()) // RFC3339 for Go's time.Time
      return this
    }

    if (typeof value === 'number' && Number.isNaN(value)) {
      return this // Guard against NaN breaking Gin int/float binding
    }

    this.params.append(key, String(value)) // Safely converts false -> "false", 0 -> "0"

    return this
  }

  set(key: string, value: ParamValue): this {
    this.params.delete(key)
    return this.append(key, value)
  }

  appendAll(record: Record<string, ParamValue>): this {
    for (const [key, value] of Object.entries(record)) {
      this.append(key, value)
    }
    return this
  }

  delete(key: string): this {
    this.params.delete(key)
    return this
  }

  toString(): string {
    return this.params.toString()
  }

  toURL(basePath: string = ''): string {
    const qs = this.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  toURLSearchParams(): URLSearchParams {
    return new URLSearchParams(this.params)
  }
}
