import type { IDivProps } from '@/interfaces/div-props'
import { range } from '@/lib/math/range'
import { useEffect, useMemo } from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './shadcn/ui/themed/pagination'

import { VariantProps } from 'class-variance-authority'
import { buttonVariants } from './shadcn/ui/themed/baseui/button'

interface IPaginationProps
  extends IDivProps, VariantProps<typeof buttonVariants> {
  itemCount?: number
  itemsPerPage?: number
  currentPage?: number
  setCurrentPage?: (page: number) => void
  alwaysShown?: boolean
}

/**
 *
 * Based on https://github.com/lukaaspl/ellipsis-pagination.
 *
 * @param param0
 * @returns
 */
export function PaginationComponent({
  itemCount = 0,
  itemsPerPage = 100,
  currentPage = 1,
  setCurrentPage,
  alwaysShown = true,
  className,
  rounded,
}: IPaginationProps) {
  const pagesCount = Math.ceil(itemCount / itemsPerPage) //+ 40
  const isPaginationShown = alwaysShown ? true : pagesCount > 1
  const isCurrentPageFirst = currentPage === 1
  const isCurrentPageLast = currentPage === pagesCount

  function changePage(page: number) {
    if (currentPage === page) {
      return
    }
    setCurrentPage?.(Math.max(1, Math.min(pagesCount, page)))
  }

  function onPageNumberClick(page: number) {
    changePage(page)
  }

  function onPreviousPageClick() {
    changePage(currentPage - 1)
  }

  function onNextPageClick() {
    changePage(currentPage + 1)
  }

  useEffect(() => {
    if (currentPage > pagesCount) {
      changePage(pagesCount)
    }
  }, [pagesCount])

  if (!isPaginationShown) {
    return
  }

  let isPageNumberOutOfRange: boolean

  /**
   * It loops through every page, converting each zero-based index to a one-based pageNumber.
   * It always shows the first page, last page, and pages within two of currentPage.
   * For pages outside that range, it shows one ellipsis per consecutive gap. isPageNumberOutOfRange tracks whether an ellipsis has already been inserted for that gap; subsequent hidden pages return null.
   * Clicking a page calls onPageNumberClick; isActive highlights the current page.
   */

  const pageNumberComps = useMemo(
    () =>
      range(pagesCount).map((index) => {
        const pageNumber = index + 1
        const isPageNumberFirst = pageNumber === 1
        const isPageNumberLast = pageNumber === pagesCount

        const isCurrentPageWithinTwoPageNumbers =
          Math.abs(pageNumber - currentPage) <= 2

        if (
          isPageNumberFirst ||
          isPageNumberLast ||
          isCurrentPageWithinTwoPageNumbers
        ) {
          isPageNumberOutOfRange = false
          console.log(
            'Rendering page number:',
            pageNumber,
            pageNumber === currentPage
          )
          return (
            <PaginationLink
              key={pageNumber}
              onClick={() => onPageNumberClick(pageNumber)}
              isActive={pageNumber === currentPage}
              rounded={rounded}
            >
              {pageNumber}
            </PaginationLink>
          )
        }

        if (!isPageNumberOutOfRange) {
          // render once then skip subsequent out-of-range page numbers
          isPageNumberOutOfRange = true
          return <PaginationEllipsis key={`ellipsis-${pageNumber}`} />
        }

        return null
      }),
    [pagesCount, currentPage]
  )

  return (
    <Pagination>
      <PaginationContent className={className}>
        <PaginationPrevious
          onClick={onPreviousPageClick}
          disabled={isCurrentPageFirst}
          rounded={rounded}
        />
        {pageNumberComps}
        <PaginationNext
          onClick={onNextPageClick}
          disabled={isCurrentPageLast}
          rounded={rounded}
        />
      </PaginationContent>
    </Pagination>
  )
}
