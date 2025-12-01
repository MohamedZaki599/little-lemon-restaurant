import { createContext, useContext, useReducer } from 'react'

const UIContext = createContext(null)

const initialState = {
  isMobileMenuOpen: false,
  isLoading: false,
  notification: null,
}

function uiReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_MOBILE_MENU':
      return { ...state, isMobileMenuOpen: !state.isMobileMenuOpen }
    case 'CLOSE_MOBILE_MENU':
      return { ...state, isMobileMenuOpen: false }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload }
    case 'CLEAR_NOTIFICATION':
      return { ...state, notification: null }
    default:
      return state
  }
}

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer(uiReducer, initialState)

  const toggleMobileMenu = () => dispatch({ type: 'TOGGLE_MOBILE_MENU' })
  const closeMobileMenu = () => dispatch({ type: 'CLOSE_MOBILE_MENU' })
  const setLoading = (isLoading) => dispatch({ type: 'SET_LOADING', payload: isLoading })
  const showNotification = (notification) => dispatch({ type: 'SET_NOTIFICATION', payload: notification })
  const clearNotification = () => dispatch({ type: 'CLEAR_NOTIFICATION' })

  const value = {
    ...state,
    toggleMobileMenu,
    closeMobileMenu,
    setLoading,
    showNotification,
    clearNotification,
  }

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) {
    throw new Error('useUI must be used within a UIProvider')
  }
  return context
}

