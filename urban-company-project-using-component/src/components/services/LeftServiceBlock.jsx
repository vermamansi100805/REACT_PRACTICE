import React, { Component } from 'react'

export default class LeftServiceBlock extends Component {
  render() {
    return (
      <aside className='leftServiceBlock'>
        <header>
          <h2>Home services at your doorstep</h2>
        </header>
        <main>
          <div className="top_block">
            <h3>What are you looking for</h3>
            <aside className="services_looking_for">
              <div className="block">1</div>
              <div className="block">2</div>
              <div className="block">3</div>
              <div className="block">4</div>
              <div className="block">5</div>
              <div className="block">6</div>
            </aside>
          </div>
          <div className="bottom_block">
            <h4>buy products</h4>
            <aside className="buy_products">
              <div className="block">
                <h4>native Ro water</h4>
              </div>
            </aside>
          </div>
        </main>
      </aside>
    )
  }
}
