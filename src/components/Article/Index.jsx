import { Data } from './data';
import { ChevronLeft, ChevronRight} from 'lucide-react';
import { useEffect, useState } from 'react';
import img_1 from '../../assets/img_1.jpg';
import tag from '../../assets/price-tag.png'

export default function Index() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [autoplay, setAutoPlay] = useState(false)

    useEffect(() => {
        autoplay && setTimeout(() => {
            nextSlide()
        }, 3000)
    })

    function prevSlide() {
        const firstSlide = currentIndex === 0
        const nextSlide = firstSlide ? Data.length - 1 : currentIndex - 1
        setCurrentIndex(nextSlide)
    }

    function nextSlide() {
        const lastSlide = currentIndex === Data.length - 1
        const nextSlide = lastSlide ? 0 : currentIndex + 1
        setCurrentIndex(nextSlide)
    }


    return (
        <section className="px-5 py-0 md:p-5 h-95 md:h-100 w-full m-auto flex justify-center items-center">
            <div className="w-full h-85 grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-2 text-neutral-700">
                {
                    Data.map((slider, index) =>
                        <div
                        onMouseEnter={() => setAutoPlay(false)}
                        onMouseLeave={() => setAutoPlay(true)}
                        key={index}
                        className={`relative h-full group ${index === currentIndex ? 'block' : 'hidden'}`}>
                            <div
                                key={index}
                                style={{ backgroundImage: `url(${slider.image})` }}
                                className='w-full h-full rounded-lg overflow-clip bg-cover bg-bottom'>
                                <div
                                    className={`h-full w-full bg-linear-to-r 
                                    ${index === 0 && 'from-[#fffef0]'} ${index === 1 && 'from-[#e3f5ff]'} ${index === 2 && 'from-[#fefef4]'}
                                    to-transparent flex flex-col gap-4 justify-center p-5 items-start`}>
                                    <div>
                                        <h1 className='text-4xl font-semibold'>{slider.title}</h1>
                                        <p>{slider.description}</p>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={prevSlide}
                                className={`absolute hidden group-hover:block top-[50%] -left-1 rounded-full 
                                    text-white/50 ${index === 0 && 'bg-[#adad92]'} ${index === 1 && 'bg-[#587585]'} 
                                ${index === 2 && 'bg-[#d1d1b4]'}  shadow-lg shadow-gray-600`}>
                                <ChevronLeft className='size-5' />
                            </button>
                            <button
                                onClick={nextSlide}
                                className={`absolute hidden group-hover:block top-[50%] -right-1 rounded-full 
                                    text-white/50 ${index === 0 && 'bg-[#adad92]'} ${index === 1 && 'bg-[#587585]'} 
                                ${index === 2 && 'bg-[#d1d1b4]'} shadow-lg shadow-gray-600`}>
                                <ChevronRight className='size-5' />
                            </button>
                        </div>
                    )
                }
                <div className='h-full w-full flex flex-row md:flex-col gap-2'>
                    <div className='h-full w-full rounded-lg overflow-clip flex items-center justify-between px-5 shadow-md bg-linear-to-r from-sky-800 to-sky-200 text-white'>
                        <h1 className='text-xs md:text-sm md:font-bold w-3/5 md:2/5'>Save up to 30% on every furniture that you are buying</h1>
                        <img className='size-10 md:size-25' src={tag} alt=''/>
                    </div>
                    <div
                    style={{ backgroundImage: `url(${img_1})` }}
                    className='h-full w-full rounded-lg overflow-clip bg-cover bg-bottom flex gap-1 items-center px-5 text-white '>
                        <h1 className='text-xs  md:text-sm md:font-bold w-3/5 md:2/5'>Enjoy free delivery on every order - no hidden fees</h1>
                    </div>
                </div>
            </div>
        </section>
    )
}