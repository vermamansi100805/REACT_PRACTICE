import React, { Component } from 'react';

export default class Menu extends Component {
  render() {
    return (
      <div className='menuBlock'>
        <nav className='navbar'>
          <ul>
            <li>
              <a href='#'>Login</a>
            </li>
          </ul>
        </nav>
      </div>
    );
  }
}
