import React from 'react'
import CounterProvider from './components/context/CounterContext'
import Counter from './components/Counter'
const App = () => {
  return (
  <section className="mainContainer">
    <article>
      <CounterProvider>
        <Counter/>
      </CounterProvider>
    </article>
  </section>
    )
}

export default App
