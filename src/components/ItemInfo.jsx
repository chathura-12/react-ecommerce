import { DeliveryInfo, CardsPay } from './Cart/SideInfo'
import {Plus, Minus, Trash } from 'lucide-react';
import Rating from './Cart/Rating'
import { useParams } from 'react-router-dom'
import { products } from './data'
import { useEffect, useState } from 'react'
import { useShoppingCart } from './Context/ShoppingCartContext'

export default function ItemInfo() {
    const {id} = useParams()
    const [product, setProduct] = useState()
    const {getItemQunatity, increaseQuantity,decreaseQuantity, removeCartItems} =  useShoppingCart()

    useEffect(() => {
        const found = products.find(item => item.id === id)
        setProduct(found)
    }, [id])

    const quantity = getItemQunatity(id)

    if (!product) { return <p>Product not found or loading...</p> }

    return(
        <section className="p-5 h-full sm:h-150 md:h-120">
            <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="h-full w-full">
                    <img className='object-cover object-center h-80 md:h-100 w-full rounded-lg' src={product.image} alt=''/>
                </div>
                <div className="h-full w-full md:px-10 flex flex-col items-start gap-5 shrink-0">
                    <h1>
                        {product.title}
                    </h1>
                    <div className='w-full flex md:flex-col items-start max-md:justify-between gap-5'>
                        <div className='flex flex-col items-start gap-5'>
                            <div><Rating rating={product.rating}/></div>
                            <span className="text-2xl font-bold">
                                {(product.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                            </span>
                            {
                                quantity ?
                                <div className='flex gap-5'>
                                    <div className='w-30 sm:w-40 h-10 p-1 flex items-center justify-between border-2 border-sky-800 max-sm:text-sm font-semibold rounded-lg'>
                                        <button className='hover:bg-sky-50 active:bg-sky-100 p-2 rounded-lg'
                                        onClick={() => increaseQuantity(product.id)}>
                                            <Plus className='size-4'/>    
                                        </button>
                                        <span>
                                            {quantity}
                                        </span>
                                        <button className='hover:bg-sky-50 active:bg-sky-100 p-2 rounded-lg'
                                        onClick={() => decreaseQuantity(product.id)}>
                                            <Minus className='size-4'/>
                                        </button>
                                    </div>
                                    <button className='hover:bg-sky-50 active:bg-sky-100 p-2 rounded-lg'
                                    onClick={() => removeCartItems(product.id)}>
                                        <Trash className='size-4'/>
                                    </button>
                                </div> :
                                <button
                                onClick={() => increaseQuantity(product.id)}
                                className='w-30 sm:w-40 h-10 flex items-center justify-center 
                                    bg-sky-800 hover:bg-sky-700 focus:bg-sky-600 max-sm:text-sm text-white font-semibold rounded-lg'>
                                Add to cart
                                </button>
                            }
                        </div>
                        <div className='pb-5'>
                            <DeliveryInfo />
                            <CardsPay />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}