export type CatalogueTab = 'terminals' | 'epos' | 'online'

export const machineAnchor = (terminalId: string) => `machine-${terminalId}`

/** Event other components dispatch to open a catalogue tab (and optionally scroll to a terminal). */
export const CATALOGUE_EVENT = 'bsi:catalogue-show'
export type CatalogueTarget = { tab: CatalogueTab; terminal?: string }
export const showInCatalogue = (target: CatalogueTarget) => window.dispatchEvent(new CustomEvent(CATALOGUE_EVENT, { detail: target }))
