import { products } from "../components/data";
import Item from "../components/Item";

export default function DinningRoom() {
    const newProducts = products.filter(product => product.category === 'Dinning Table')


    return (
        <div className="p-2 pb-5 md:p-5 flex flex-col gap-4 overflow-clip bg-white">
            <h1 className="text-3xl font-semibold mx-6 underline">Dinning Room</h1>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {
                    newProducts.map(item =>
                        <div key={item.id} className="flex items-center justify-center">
                            <Item id={item.id} title={item.title} image={item.image} rating={item.rating} price={item.price} />
                        </div>
                    )
                }
            </div>
        </div>
    )
}