/**
 * Pagination Utilities
 *
 * Helpers for handling MYOB OData-style pagination.
 */

import type { PaginatedResponse, PaginationParams } from '../types/entities.js';

/**
 * Default pagination settings
 */
export const PAGINATION_DEFAULTS = {
  top: 20,
  maxTop: 100,
} as const;

/**
 * Normalize pagination parameters for MYOB OData API
 */
export function normalizePaginationParams(
  params?: PaginationParams,
  maxTop = PAGINATION_DEFAULTS.maxTop
): PaginationParams {
  return {
    top: Math.min(params?.top || PAGINATION_DEFAULTS.top, maxTop),
    skip: params?.skip,
    filter: params?.filter,
    orderBy: params?.orderBy,
  };
}

/**
 * Create an empty paginated response
 */
export function emptyPaginatedResponse<T>(): PaginatedResponse<T> {
  return {
    items: [],
    count: 0,
    nextPageLink: undefined,
  };
}

/**
 * Create a paginated response from an array
 */
export function createPaginatedResponse<T>(
  items: T[],
  options: {
    nextPageLink?: string;
  } = {}
): PaginatedResponse<T> {
  return {
    items,
    count: items.length,
    nextPageLink: options.nextPageLink,
  };
}

/**
 * Calculate skip value for next page
 */
export function getNextSkip(currentSkip: number, top: number, totalReturned: number): number | undefined {
  if (totalReturned < top) {
    return undefined; // No more pages
  }
  return currentSkip + top;
}
