import React, { useState, Fragment } from 'react';
import { useLocation } from 'react-router-dom';
import PRODUCTS from '../../products.json';

const Products = () => {
  let location = useLocation();
  let [products, setProducts] = useState(PRODUCTS);

  return (
    <main>
      <div>
        <h1>{location.state?.name}</h1>
        <p>{location.state?.city}</p>
      </div>

      <div className='products'>

        {products.length > 0 &&
          products.map(product => (
            <Fragment key={product.id}>
              <div className="container">
                <figure>
                  <picture>
                    <img
                      src={product.image}
                      alt={product.title}
                      height={150}
                      width={150}
                    />
                  </picture>
                </figure>
              </div>
            </Fragment>
          ))
        }
      </div>
    </main>
  );
};

export default Products;
