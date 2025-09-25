import React from "react";

const Footer = () => {
  return (
    <footer className="relative w-full py-12 bg-purple-900 text-white mt-12">
      <div className="max-w-6xl mx-auto text-center">
        <p className="mb-4">
          &copy; {new Date().getFullYear()} The Wizard&apos;s Marketplace
        </p>
        <p className="text-sm">Crafted with spells & potions ✨</p>
      </div>
    </footer>
  );
};

export default Footer;
