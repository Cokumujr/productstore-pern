import { ShoppingBag, Plus } from "lucide-react"

function Navbar() {
    return (
        <header className=' border-b border-neutral-300 bg-card'>
            <div className='container mx-auto flex items-center justify-between px-6 py-4'>

                <div className="flex items-center gap-3 ">
                    <div className="flex items-center bg-neutral-950 justify-center rounded-md md:rounded-lg w-6 h-6 md:w-8 md:h-8 ">
                        <ShoppingBag className="text-neutral-50" />
                    </div>
                    <div>
                        <h1 className="text-neutral-950 font-bold text-sm md:text-2xl">Product Manager</h1>
                        <p className="text-sm text-neutral-500">Manage your product catalog</p>
                    </div>
                </div>

                <button className=" flex items-center gap-2 bg-neutral-900 rounded-lg px-2 py-2 text-neutral-50 text-nowrap text-sm md:text-base ">
                    <Plus className="w-4 h-4" />
                    Add Product
                </button>
            </div>
        </header>
    )
}

export default Navbar
