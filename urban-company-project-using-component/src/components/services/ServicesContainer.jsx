import React, { Component } from 'react';
import LeftServiceBlock from './LeftServiceBlock';
import RightServiceBlock from './RightServiceBlock';

export default class ServicesContainer extends Component {
  render() {
    return (
      <section id="serviceBlock">
        <article className='container'>
          <LeftServiceBlock />
          <RightServiceBlock />
        </article>
      </section>
    );
  }
}
