import { useEffect } from "react";

import "./drawer.css";

interface DrawerType {
  children: React.ReactNode;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function Drawer({ children, isOpen, setIsOpen }: DrawerType) {
  useEffect(() => {
    const handleEscapeKey = (event: { key: string }) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.classList.add("overflow-hidden");
      document.addEventListener("keyup", handleEscapeKey);
    } else {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keyup", handleEscapeKey);
    }

    // Cleanup when component unmounts or isOpen changes
    return () => {
      document.removeEventListener("keyup", handleEscapeKey);
    };
  }, [isOpen, setIsOpen]);

  return (
    isOpen && (
      <>
        {/* Overlay */}
        <div
          className="fixed inset-0 z-999 bg-black/60"
          onClick={() => setIsOpen(false)}
        ></div>
        <dialog
          className="fixed top-0 left-auto z-1000 h-screen w-2xl overflow-y-auto p-10"
          open={isOpen}
        >
          {children}
        </dialog>
      </>
    )
  );
}

export default Drawer;
