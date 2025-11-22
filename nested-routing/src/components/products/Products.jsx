import React, { useState,Fragment } from 'react'
import PRODUCTS from '../../products.json'
const Products = () => {
    let [products,setProducts] = useState(PRODUCTS)
  return (
    <div className='products'>
      <h1>Products</h1>
      {
        products.map.length>0 && 
                products.map(product =>(
                  <Fragment key={product.id}>
                    <div className="container">
                      <figure>
                        <picture>
                          <img src={product.image} alt={product.title} height={150} width={150}/>
                        </picture>
                      </figure>
                    </div>
                  </Fragment>
                ))
      }
    </div>
  )
}

export default Products
