import { Search, ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { products } from '../data';
import Suggestions from './Suggestions';


export default function SearchBar({ open, setOpen }) {

    const [filteredProducts, setFilteredProducts] = useState([])
    const [showSuggestions, setShowSuggestions] = useState(false)
    const [newProducts, setNewProducts] = useState([])

    // function handleProducts() {
    //     products.map(product => setNewProducts(prevProducts =>
    //         [...prevProducts, product.title]))
    // }

    // useEffect(() => {
    //     handleProducts()
    // }, [])

    // function handleChange(event) {
    //     const query = event.target.value.toLowerCase()

    //     setSearchParam(query)
    //     if (query.length > 1) {
    //         const filteredData =
    //             newProducts && newProducts.length ?
    //                 newProducts.filter((product) => product.toLowerCase().indexOf(query) > -1)
    //                 : [];
    //         setFilteredProducts(filteredData)
    //         if (filteredData.length !== 0) {
    //             setShowSuggestions(true)
    //         }
    //     }
    //     else {
    //         setShowSuggestions(false)
    //     }
    // }

    //  function handleClick(event) {
    //     setShowSuggestions(false)
    //     setSearchParam(event.target.innerText)
    //     setFilteredProducts([])
    // }


    return (
        <form 
            className=' w-full dark:text-black'>
            <div className='flex sm:hidden items-center gap-2 space-y-6 w-full'>
                <button
                    onClick={() => setOpen(!open)}
                    className='h-9.5 w-9.5 bg-[#f0f5ff] flex items-center justify-center rounded-md shadow'>
                    {
                        open ? <ArrowLeft className='size-5' /> :
                            <Search className='size-5' />
                    }
                </button>
                {
                    open &&
                    <div className='flex flex-col'>
                        <div className="border grow h-12.5 bg-[#f0f5ff] rounded-md shadow-inner flex items-center px-0.75 py-3.75">
                            <Search className='size-5 m-2' />
                            <input
                                className="w-full outline-none px-1.25 text-[15px]"
                                type="search" placeholder="Search product" />
                        </div>
                        {showSuggestions ? <Suggestions handleClick={handleClick} data={filteredProducts} /> : null}
                    </div>
                }
            </div>
            <div>
                <div className="hidden sm:flex w-80 h-12.5 bg-[#f0f5ff] rounded-md shadow-inner items-center px-0.75 py-3.75">
                    <Search className='size-5 m-2' />
                    <input
                        className="w-full outline-none px-1.25 text-[15px]"
                        type="search" placeholder="Search product" />
                </div>
                {/* <div className='absolute '>
                    {showSuggestions ? <Suggestions handleClick={handleClick} data={filteredProducts} /> : null}
                </div> */}
                
            </div>
        </form>

    )
}