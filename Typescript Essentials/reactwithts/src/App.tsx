import axios from 'axios';
import { useEffect, useState } from 'react'
import type { Product } from './types';
import ProductCard from './components/ProductCard';

// const App = (props: Props) => {  // "props" value is never read
const App = () => {
  // const [productsData, setProductsData] = useState([]);   // No error = "Inference" is working..

  // 2>
  // generic block: given values or variables
  const [productsData, setProductsData] = useState<Product[]>([]);  // now this is made static => similar to mongodb's schema

  let getData = async () => {
    let res = await axios.get("https://fakestoreapi.com/products");
    console.log(res);
    setProductsData(res.data);
    // console.log("products =>", productsData);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    // <div>App</div>
    // 2>
    <div>
      {productsData.map((val) => (
        <ProductCard key={val.id} product={val} />
      ))}
    </div>
  )
}

export default App