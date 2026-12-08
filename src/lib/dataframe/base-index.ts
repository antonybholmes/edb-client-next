import type { IndexMapFunc, Shape } from '.'

import { Cell, cellNum, cellStr } from './cell'

export abstract class BaseIndex<T extends Cell> {
  private _name: string

  constructor(opts: { name?: string } = {}) {
    const { name = '' } = opts
    this._name = name
  }

  /**
   * Returns the name of the index.
   */
  get name(): string {
    return this._name
  }

  /**
   * Sets the name of the index.
   */
  set name(name: string) {
    this._name = name
  }

  /**
   * Returns all values in the index.
   */
  abstract get values(): readonly T[]

  /**
   * Returns the value at a given position in the index.
   *
   * @param index the position to get
   */
  abstract at(index: number): T

  /**
   * Sets the value at a given position in the index.
   *
   * @param index the position to set
   * @param value the value to set
   */
  abstract set(index: number, value: T): void

  map<T>(f: IndexMapFunc<T>): T[] {
    return _map(this, f)
  }

  /**
   * Return the values of the index as strings
   */
  get strs(): readonly string[] {
    return this.values.map((v) => cellStr(v))
  }

  /**
   * Returns the number of elements in the index.
   * Must be implemented by subclasses to
   * return the number of elements in the index.
   */
  abstract get length(): number

  /**
   * Synonym for length.
   */
  get size(): number {
    return this.length
  }

  /**
   * Returns the shape of the index, typically n x 1
   */
  get shape(): Shape {
    return [this.length, 1] as Shape
  }

  /**
   * Returns an index value as a string.
   *
   * @param index
   * @returns
   */
  str(index: number): string {
    return cellStr(this.at(index))
  }

  /**
   * Returns an index value as a number.
   *
   * @param index
   * @returns
   */
  num(index: number): number {
    return cellNum(this.at(index))
  }

  /**
   * Return the index values as purely numbers
   */
  get nums(): readonly number[] {
    return this.values.map((v) => cellNum(v))
  }

  /**
   * Returns the index values as numbers, removing any NaNs
   */
  get numsNoNA(): number[] {
    return this.nums.filter((v) => !isNaN(v))
  }

  abstract copy(): BaseIndex<T>

  abstract entries(): IterableIterator<[number, T]>

  abstract [Symbol.iterator](): IterableIterator<T>
}

function _map<T>(index: BaseIndex<Cell>, f: IndexMapFunc<T>): T[] {
  return index.values.map((x, i) => f(x, i))
}
