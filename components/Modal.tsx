import React from 'react';
import { motion } from 'framer-motion';

const Modal: React.FC<{open:boolean,onClose:()=>void,children?:React.ReactNode}> = ({open,onClose,children}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}} className="bg-white rounded p-6 max-w-lg w-full">
        {children}
        <div className="mt-4 text-right">
          <button onClick={onClose} className="px-3 py-2 bg-slate-200 rounded">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default Modal;
