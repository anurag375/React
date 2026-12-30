import React from 'react'
import demo from './assets/demo.jpg'

const ProductsCard = ({ product, del }) => {
    // console.log(product);
    // del();
    
  return (
    <div className='p-2 border-2 rounded flex flex-col gap-4    h-fit'>
        <div className='w-40   h-50'>
            <img src={product.image} alt="image" />
        </div>
        <div>
            <h2 className='font-semibold'>{product.title.substring(0,20)}</h2>
            <p className='text-xs'>{product.category}</p>
            <p className='text-green-600'>{product.price}</p>
        </div>
        <button onClick={() => del(product.id)} className='p-2 bg-red-500 rounded'>Delete</button>
    </div>
  )
}

export default ProductsCard
