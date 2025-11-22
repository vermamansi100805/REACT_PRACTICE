import React, { Component } from 'react'
import { GrLocation } from "react-icons/gr";
import { FaAngleDown } from "react-icons/fa6";
import { FiSearch } from "react-icons/fi";

export default class SearchComp extends Component {
  render() {
    return <div className='searchBlock'>
        <aside className='searchDivider'>
            {/*-----------------left search------------*/}
            <div className='leftSearch'>
                <span className='icon_left'><GrLocation/></span>
                <span className='inputContent'>
                    <input type='text' placeholder='Bangalore'/>
                </span>
                <span className='icon-right'><FaAngleDown/></span>
            </div>
            {/*-----------------right search------------*/}
            <div className='rightSearch'>
                <span className='icon_left'><FiSearch/></span>
                <span className='inputContent'>
                    <input type='text' placeholder='Search for cleaning'/>
                </span>
            </div>
        </aside>
    </div>
  }
}
