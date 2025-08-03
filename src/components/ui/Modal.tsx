import React from 'react';

interface ModalProps {
    children: React.ReactNode;
    title: string;
    onClose: () => void;
    size?: string;
}

const Modal = ({ children, title, onClose, size = "6xl" }: ModalProps) => {

    return (
        <div className="modal modal-open fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30">
            <div className={`modal-box w-full rounded-lg p-0 max-w-${size} py-3 px-5`}>
                <div className="modal-head flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-black btn-circle btn-ghost btn-sm hover:text-red-500 font-bold text-xl"
                    >
                        &times;
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};

export default Modal;
