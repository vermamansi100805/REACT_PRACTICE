import React from 'react'
import Container from './components/Container'
import { theme, themeContextApi } from './components/context/themeContext'

const App = () => {
  return (
    <themeContextApi.Provider value={theme}>
      <Container/>
    </themeContextApi.Provider>
  )
}

export default App
