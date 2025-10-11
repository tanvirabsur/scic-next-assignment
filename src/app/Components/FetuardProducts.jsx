"use client";
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import useFetch from '@/hooks/useFetch';

export default function FetuardProducts() {
   const {data} = useFetch('/products.json')
    console.log(data.products);
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 '>
        {
            data.products?.map((product)=> <ProductCard key={product.id} products={product}/>)
        }
    </div>
  )
}
