import axios from 'axios';
import {useEffect,useState,Fragment} from 'react'
const App = () => {
  let [products,setProducts] = useState(null)
  //once the component has been mounted we need to update it
  let fetchProducts = async()=>{
    /*  let data = await window.fetch("https://api.escuelajs.co/api/v1/products")
     let finalProducts = await data.json();
     setProducts(finalProducts)*/
     let {data} = await axios.get("https://api.escuelajs.co/api/v1/products")
     setProducts(data);
  };
  useEffect(()=>{
    fetchProducts();
  },[])
  return (
    <aside className='flex-container'>
      {
        products===null?'loading...':
        products.map(
          product=>(
          <div className='container' key={product.id}>
          <img src={product.images[0] || 'http://www.sitech.co.id/assets/img/products/default.jpg'} alt={product.title} height={200} width={200}/>
          <h2>{product.title}</h2>
        </div>))
      }
    </aside>
  )
}

export default App
