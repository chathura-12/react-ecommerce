import { ShoppingCart } from 'lucide-react'
import Rating from './Cart/Rating'
import { Link } from 'react-router-dom'

export default function Item({id, title, image, price, rating}) {

    return (
        <div className="h-80 w-50 sm:w-55 overflow-clip rounded-lg p-1 shrink-0 shadow-sm shadow-neutral-200 bg-white">
            <div className='w-full h-40 overflow-clip rounded-lg'>
                <img className='object-cover object-center w-60 h-40 hover:w-61 hover:h-41 transition-all duration-300'
                    src={image} alt='' />
            </div>
            <div className='space-y-2 px-2 py-2'>
                <h1 className="line-clamp-3 text-sm cursor-pointer hover:underline">
                    {title}
                </h1>
                <Rating rating={rating} />
                <div className='flex items-center justify-between'>
                    <span className='text-xl font-bold cursor-default'>
                        {(price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </span>
                    <Link
                        to={`/item/${id}`}
                        className='h-10 w-10 flex items-center justify-center rounded-full 
                        bg-[#f6f8fd] hover:bg-neutral-100'>
                        <ShoppingCart className='text-neutral-700' />
                    </Link>

                </div>
            </div>
        </div>

    )
}