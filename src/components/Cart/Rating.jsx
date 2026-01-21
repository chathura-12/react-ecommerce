import { Star, StarHalf } from 'lucide-react';

export default function Rating({rating}) {
    return (
        <div className='flex items-center gap-2'>
            <div className="flex">
                {[...Array(5)].map((_,i) => {
                    let index = i + 1
                    if (rating >= (index)) {
                        return <Star key={i} className='text-yellow-400 size-3 md:size-4'/>
                    }
                    else if ( rating >= index - 0.5) {
                        return <StarHalf key={i} className='text-yellow-400 size-3 md:size-4'/>
                    }
                    else {
                        return <Star key={i} className='size-3 md:size-4 text-black/60 '/>
                    }
                })}
            </div>
            <div className='text-xs md:text-sm text-black/80'>({rating})</div>
        </div>
        
    )
}