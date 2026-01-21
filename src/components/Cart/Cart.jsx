import { Truck, Clock, CreditCard, ShoppingCart, X } from 'lucide-react';
import { CardsPay, DeliveryInfo } from './SideInfo';
import { useShoppingCart } from '../Context/ShoppingCartContext';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { products } from '../data';
import check from '../../assets/check.png'
import { useState } from 'react';

export default function Cart() {

    const { success, setSuccess, cartItems,hasAccount, handleOrder} = useShoppingCart()

    const OrderNum = Math.floor(10000 + Math.random() * 90000);

    console.log(cartItems)

    return (
        <section className='bg-white h-full'>
            {
                success &&
                <section
                    className='fixed inset-0 z-999 h-full min-h-screen w-screen bg-black/50 
                    flex items-center justify-center py-8'>
                    <div className='relative w-100 h-full bg-white rounded-lg flex flex-col items-center gap-4 py-5'>
                        <img className='size-15' src={check} alt='' />
                        <h1 className='text-lg font-semibold'>Order Confirmed!</h1>
                        <p className='text-sm w-80 flex justify-center text-center text-neutral-600'>
                            Thank you for your purchase. Your order has been received and will be processed shortly
                        </p>
                        <div className='w-80 h-20 rounded-lg bg-neutral-100 flex flex-col items-center justify-center'>
                            <span className='text-sm text-neutral-600'>Order Number</span>
                            <span className='font-bold text-lg'>#{OrderNum}</span>
                        </div>
                        <p className='w-80 text-center text-sm text-neutral-600'>
                            A confirmation email has been sent to your email address with order details and tracking information
                        </p>
                        <HashLink
                        onClick={() => setSuccess(false)}
                        to="/#shop"
                        className='py-2 px-4 text-sm text-white font-semibold rounded-lg bg-sky-800 hover:bg-sky-700'>
                            Continue Shopping
                        </HashLink>
                        <button
                        onClick={() => setSuccess(false)}
                        className='absolute top-2 right-2 h-8 w-8 flex justify-center items-center rounded-full hover:bg-neutral-100'>
                            <X />
                        </button>
                    </div>

                </section>
            }
            <div className="w-screen py-2 px-8 flex justify-between items-center gap-4 
            bg-[#f3f6fb] overflow-auto">
                <div className='flex gap-2 items-center justify-start w-50 shrink-0'>
                    <Truck className='size-6 shrink-0' />
                    <div>
                        <h1 className='font-bold text-sm'>Free Shipping</h1>
                        <p className='text-xs'>Speacial for you</p>
                    </div>
                </div>
                <div className='flex gap-2 items-center justify-center w-50 shrink-0'>
                    <CreditCard className='size-6 shrink-0' />
                    <div>
                        <h1 className='font-bold text-sm'>Flexible payemnt</h1>
                        <p className='text-xs'>Pay how you want</p>
                    </div>
                </div>
                <div className='flex gap-2 items-center justify-end w-50 shrink-0'>
                    <Clock className='size-6 shrink-0' />
                    <div>
                        <h1 className='font-bold text-sm'>24x7 Service</h1>
                        <p className='text-xs'>Get support every time</p>
                    </div>
                </div>
            </div>
            <section className='relative dark:text-white w-full h-full pt-5 px-4 md:px-8 flex flex-col md:grid grid-cols-[5fr_2fr]'>
                <section>
                    <div className='md:mr-10 lg:mr-16 rounded-md overflow-clip'>
                        {cartItems && cartItems.length ?
                            <table className='w-full overflow-y-auto'>
                                <thead className='bg-sky-800/40'>
                                    <tr>
                                        <th></th>
                                        <th className='p-2'>Product</th>
                                    </tr>
                                </thead>
                                {
                                    cartItems?.map((product, index) =>
                                        <CartItem key={product.id} index={index} id={product.id} quantity={product.quantity} />
                                    )
                                }
                            </table> :
                            <div className='flex flex-col items-center justify-center gap-4 p-4'>
                                <div className='flex items-center justify-center gap-4'>
                                    <ShoppingCart className='size-24 text-black/30 dark:text-neutral-100' />
                                    <div>
                                        <h1 className='font-bold'>Your Shopping Cart is empty</h1>
                                        <p className='text-sm'>Add your favourite items in it</p>
                                    </div>
                                </div>
                                {
                                    !hasAccount &&
                                    <div className='flex flex-col items-center text-sm font-semibold gap-2'>
                                        <Link to='/register'>
                                            <button className='w-40 h-10 cursor-pointer items-center rounded-full bg-sky-800 text-white'>
                                                Sign in / Register
                                            </button>
                                        </Link>
                                    </div>
                                }
                                
                            </div>
                        }
                    </div>
                    <div className='md:hidden pt-10 flex justify-between'>
                        <DeliveryInfo />
                        <CardsPay />
                    </div>
                </section>
                <div className='bg-white hidden md:flex flex-col gap-4 sticky top-1/8 pt-6 w-full h-100'>
                    <h1 className='font-semibold text-lg'>Order Summery</h1>
                    <div className='space-y-1'>
                        <div className='flex justify-between items-center font-semibold'>
                            <span>Total</span>
                            <div className='text-lg'>
                                {cartItems.reduce((total, cartItem) => {
                                    const Item = products.find(i => i.id === cartItem.id)
                                    return Item ? total + Item.price * cartItem.quantity : total
                                }, 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                            </div>
                        </div>
                        <p className='text-xs'>Please refer to your final actual payment amount.</p>
                    </div>
                    {
                        cartItems.length === 0 ?
                        <div className='w-40 h-10 flex justify-center items-center rounded-full cursor-pointer
                        focus:bg-sky-600 bg-sky-800 hover:bg-sky-700 text-sm text-white'>
                            Proceed the cart
                        </div> :
                        <div className='flex justify-center items-center'>
                            {!hasAccount
                                ? <Link to='/register' className='w-40 h-10 flex justify-center items-center rounded-full 
                                bg-sky-800 hover:bg-sky-700 text-sm text-white'>
                                    Proceed the cart
                                </Link>
                                : <button
                                    onClick={handleOrder}
                                    className='w-40 h-10 flex justify-center items-center rounded-full 
                                        bg-sky-800 hover:bg-sky-700 text-sm text-white'>
                                    Proceed the cart
                                </button>
                            }
                        </div>
                    }
                    <div className='pt-5 space-y-4'>
                        <DeliveryInfo />
                        <CardsPay />
                    </div>

                </div>
                <div className='block md:hidden fixed bottom-5 left-0 w-full h-34 px-4 bg-white dark:bg-[#120d33]'>
                    <div className='border-t py-1 border-neutral-200'>
                        <h1 className='font-semibold'>Order Summery</h1>
                        <div className='flex justify-between items-center font-semibold'>
                            <span className='text-sm'>Total</span>
                            <span className='text-lg'>$ 0.00</span>
                        </div>
                        <p className='text-xs'>Please refer to your final actual payment amount.</p>
                        <div className='flex justify-center items-center mt-2'>
                            <button className='w-40 h-10 items-center rounded-full bg-sky-800 text-sm text-white'>
                                Proceed the cart
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </section>
    )
}