// export function deepMerge<T>(defaults: T, saved: unknown): T {
//   if (defaults == null) {
//     return (saved ?? defaults) as T
//   }

//   if (Array.isArray(defaults)) {
//     return (Array.isArray(saved) ? saved : defaults) as T
//   }

//   if (!isObj(saved)) {
//     return defaults
//   }

//   if (isObj(defaults)) {
//     // empty default object = dynamic-key record, keep whatever was saved
//     if (Object.keys(defaults).length === 0) {
//       return saved as T
//     }

//     return Object.fromEntries(
//       Object.keys(defaults).map((k) => [k, deepMerge(defaults[k], saved[k])])
//     ) as T
//   }

//   // if the saved value's type no longer matches the default's
//   // (e.g. string -> number), discard it and use the default
//   return (typeof defaults !== typeof saved ? defaults : saved) as T
// }

export function isObj(v: unknown): v is Record<string, any> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

/**
 * Deeply merges the source object into the target object, preserving the structure of the target.
 * Arrays are replaced entirely, and objects are merged recursively.
 *
 * @param target The target object to merge into.
 * @param source The source object to merge from.
 * @returns The merged object.
 */
export function deepMerge<T>(target: T, source: Partial<T>): T {
  if (Array.isArray(target)) {
    return (Array.isArray(source) ? source : target) as T
  }

  if (!isObj(target) || !isObj(source)) {
    return (source === undefined ? target : source) as T
  }

  const result = { ...target }

  for (const key of Object.keys(source)) {
    const sourceValue = source[key]
    const targetValue = result[key]

    if (sourceValue === undefined) {
      continue
    }

    if (isObj(targetValue) && isObj(sourceValue)) {
      result[key] = deepMerge(targetValue, sourceValue)
    } else {
      result[key] = sourceValue
    }
  }

  return result as T
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K]
}

/**
 * Reconciles the saved values with the default values, ensuring that the resulting object
 * maintains the structure of the defaults while incorporating any valid saved values.
 *
 * @param defaults The default values to reconcile against.
 * @param saved The saved values to merge with the defaults.
 * @returns The reconciled object combining defaults and saved values.
 */
export function reconcile<T>(defaults: T, saved: DeepPartial<T>): T {
  if (Array.isArray(defaults)) {
    return (Array.isArray(saved) ? saved : defaults) as T
  }

  if (!isObj(defaults)) {
    return (saved === undefined ? defaults : saved) as T
  }

  if (!isObj(saved)) {
    return defaults
  }

  const result: Partial<T> = {}

  for (const key of Object.keys(defaults)) {
    result[key] = reconcile(defaults[key], saved[key])
  }

  return result as T
}

// function isPlainObject(value: unknown): value is Record<string, any> {
//   if (value === null || typeof value !== 'object') {
//     return false
//   }

//   const prototype = Object.getPrototypeOf(value)

//   return prototype === Object.prototype || prototype === null
// }
