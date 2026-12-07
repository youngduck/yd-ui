import { createContext } from 'react'

export interface IModalSlotContext {
  headerSlotEl: HTMLElement | null
  footerSlotEl: HTMLElement | null
  registerHeader: () => () => void
  registerFooter: () => () => void
}

export const ModalSlotContext = createContext<IModalSlotContext | null>(null)
