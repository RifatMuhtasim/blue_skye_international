import { useSyncExternalStore } from 'react'

const noopSubscribe = () => () => {}

/**
 * A value that only exists in the browser (URL query, today's date…).
 * Returns `serverValue` while prerendering and during hydration, then the client value —
 * so the prerendered HTML and the first client render always match.
 * `getClientValue` must return a primitive (string/number) so React can compare snapshots.
 */
export function useClientValue<T extends string | number | undefined>(getClientValue: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, getClientValue, () => serverValue)
}
