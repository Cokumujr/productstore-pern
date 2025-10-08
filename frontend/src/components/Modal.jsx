import { X } from "lucide-react";

function Modal({ isOpen, onClose, title, children, size = "md" }) {
    if (!isOpen) return null;

    const sizeClasses = {
        md: "max-w-md",
        lg: "max-w-2xl"
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop - clicking closes modal */}
            <div
                className="absolute inset-0 bg-black/20 bg-opacity-50"
                onClick={onClose}
            />

            {/* Modal Box */}
            <div className={`relative bg-white rounded-lg shadow-xl ${sizeClasses[size]} w-full mx-4 z-10`}>
                <div className="flex items-center justify-between p-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="size-5" />
                    </button>
                </div>

                {/* Content here */}
                <div className="p-4">{children}</div>
            </div>
        </div>
    );
}

export default Modal
