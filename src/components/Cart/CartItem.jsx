import { useShoppingCart } from "../Context/ShoppingCartContext"
import {Plus, Minus, Trash } from 'lucide-react';
import { products } from "../data";
import Rating from "./Rating";

export default function CartItem({index, id, quantity}) {
    const {increaseQuantity, decreaseQuantity, removeCartItems } = useShoppingCart()

    const item = products.find(item => item.id === id)
    if (item === null) return null

    console.log(item.rating)
    return (
        <tbody className='bg-white'>
            <tr>
                <td className='p-2 border-b border-neutral-200'>#{index + 1}</td>
                <td className='flex gap-2 items-center p-2 border-b border-neutral-200'>
                    <div className='h-28 w-28 shrink-0'>
                        <img className='object-cover h-full w-full rounded-md' src={item.image} alt='' />
                    </div>
                    <div className='flex flex-col justify-between h-28 w-full items-start'>
                        <div className='space-y-1'>
                            <p className='text-sm line-clamp-2'>
                                {item.title}
                            </p>
                            <div><Rating rating={item.rating} /></div>
                        </div>
                        <div className='flex justify-between items-center w-full '>
                            <span className='font-semibold text-sm sm:text-lg'>
                                {(item.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                            </span>
                            <div className='flex gap-2 sm:gap-1.5 md:gap-5  items-center'>
                                <span className="text-red-950 text-sm sm:text-base md:text-xl font-bold">
                                    {(item.price * quantity).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                </span>
                                <button className="hover:text-red-700 focus:text-red-800" 
                                onClick={() => removeCartItems(item.id)}>
                                    <Trash className='size-4 sm:size-5' />
                                </button>
                                <div className="w-18 sm:w-24 h-6 p-1 border-2  rounded-full flex justify-between items-center">
                                    <button className="hover:text-neutral-500" 
                                    onClick={() => increaseQuantity(item.id)}>
                                        <Plus className='size-3 sm:size-4' />
                                    </button>
                                    <span className="text-xs sm:text-base">{quantity}</span>
                                    <button
                                    className="hover:text-neutral-500" 
                                    onClick={() => decreaseQuantity(item.id)}>
                                        <Minus className='size-3 sm:size-4' />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </tbody>
    )
}