import { ShoppingBag, Plus, ShoppingBagIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { useProductStore } from "../store/useProductStore"

function Navbar() {
    const { setIsAddModalOpen } = useProductStore()

    return (
        <nav className='border-b border-neutral-300 py-6'>
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between">
                    {/* left logo */}
                    <Link to="/" >
                        <div className="flex items-center gap-2">
                            <ShoppingBag />
                            <div className="flex flex-col">
                                <h2 className="font-bold text-xl">Product Manager</h2>
                                <p className="text-sm text-gray-600">Manage your product catalog</p>
                            </div>
                        </div>
                    </Link>

                    {/* right button */}
                    <div className="flex gap-3 items-center">

                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className=" px-2 py-2 text-white rounded-lg bg-neutral-950 hover:bg-neutral-900 flex items-center gap-2">
                            <Plus />
                            Add Product
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
