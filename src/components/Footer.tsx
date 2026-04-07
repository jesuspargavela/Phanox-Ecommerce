import { FaInstagram, FaTwitter } from "react-icons/fa";

import "./footer.css";

function Footer() {
  return (
    <footer className="flex flex-col items-center gap-y-2 p-5">
      <p className="text-gray-400">&copy; 2026 Phanox All Rights Reserved</p>
      <div className="flex gap-x-3">
        <FaInstagram />
        <FaTwitter />
      </div>
    </footer>
  );
}

export default Footer;
