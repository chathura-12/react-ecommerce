import { ShieldCheck, Check } from 'lucide-react'
import card_1 from '../../assets/card.png'
import card_2 from '../../assets/american-express.png'
import card_3 from '../../assets/visa.png'
import card_4 from '../../assets/apple-pay.png'
import card_5 from '../../assets/google-pay.png'

export function CardsPay() {
    const cards = [card_1, card_2, card_3, card_4, card_5]

    return (
        <div className='font-semibold space-y-2 text-sm mt-2'>
            <div className='flex gap-2'><ShieldCheck className='size-5 text-green-600' /><h1>Payment Methods</h1></div>
            <div className='flex gap-2'>
                {
                    cards.map((card, i) =>
                        <img key={i} className='h-10 w-10 object-cover' src={card} alt='' />
                    )
                }
            </div>
        </div>
    )
}
export function DeliveryInfo() {
    return (
        <div className='space-y-1'>
            <h1 className='font-semibold text-sm'>Delivery guarantee</h1>
            <div className='text-xs text-black/60 space-y-1'>
                <p className='flex gap-1'><Check className='size-4 text-green-500' />29-day no update refund</p>
                <p className='flex gap-1'><Check className='size-4 text-green-500' />Return if item damaged</p>
                <p className='flex gap-1'><Check className='size-4 text-green-500' />44-day no delivery refund</p>
            </div>
        </div>
    )
}