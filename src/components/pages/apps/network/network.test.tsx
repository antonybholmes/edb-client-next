import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useNetwork, useNetworkStore, type INode } from './network'

describe('node opacity scaling', () => {
  afterEach(() => {
    useNetworkStore.setState({ network: undefined })
  })

  function getOpacities(metrics: number[]) {
    const nodes: INode[] = metrics.map((opacityMetric, i) => ({
      id: `${i}`,
      nodeId: `${i}`,
      groupId: '',
      size: 1,
      opacityMetric,
      data: {},
    }))

    useNetworkStore.setState({
      network: { id: 'test', name: 'test', nodes, nodeMap: {}, edges: [] },
    })

    const { result, unmount } = renderHook(() => useNetwork())
    const opacities = [...result.current.nodeOpacityMap.values()]
    unmount()
    return opacities
  }

  it('uses full opacity when all metrics are equal', () => {
    expect(getOpacities([1, 1])).toEqual([1, 1])
    expect(getOpacities([0, 0])).toEqual([1, 1])
  })

  it('scales differing metrics between the minimum opacity and 1', () => {
    expect(getOpacities([2, 4, 6])).toEqual([0.25, 0.625, 1])
  })
})
