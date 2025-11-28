import { useState } from "react";


function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="w-full flex flex-col">

      {/* ---------- TOP GREEN BAR ---------- */}
      <div className="w-full bg-[#0AA06E] text-white text-[10px] sm:text-[12px] py-1 flex justify-between px-2 sm:px-4">
        <p className="hidden sm:block">ORDER TRACKING 🚚</p>
        <p className="text-[10px] sm:text-[12px] text-center flex-1 sm:flex-none">
          Refer and earn extra discount. Click here…
        </p>
        <p className="flex items-center gap-1 text-[10px] sm:text-[12px]">📍 140486</p>
      </div>

      {/* ---------- LOGO + SEARCH + ICONS ---------- */}
      <div className="w-full bg-white shadow-sm py-2 sm:py-3 px-3 sm:px-4 flex justify-between items-center">

        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.jpg" alt="Gemlay" className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px]" />
          <h2 className="font-bold text-lg text-[#1E1E1E] hidden sm:block">GEMLAY</h2>
        </div>

        {/* Middle: Search */}
        <div className="hidden md:flex w-[40%] lg:w-[45%] border rounded-full px-3 py-2 items-center bg-gray-100">
          <input
            type="text"
            placeholder="Slim Sparkle Diamond Ring |"
            className="bg-transparent w-full outline-none text-sm"
          />
          <span className="text-gray-600">🔍</span>
        </div>

        {/* Right: Icons + Mobile Menu */}
        <div className="flex items-center gap-3 sm:gap-4 text-[#1E1E1E] text-[18px]">

          {/* Desktop Icons */}
          <p className="hidden sm:block">👤</p>
          <p className="hidden sm:block">🛒</p>
          <p className="hidden sm:block">💰</p>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="sm:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* ---------- MENU BAR (Desktop) ---------- */}
      <div className="w-full bg-white border-y px-4 py-2 hidden md:flex justify-between text-[12px] lg:text-sm font-semibold">
        <p className="cursor-pointer">NEW ARRIVAL</p>
        <p className="cursor-pointer">RINGS</p>
        <p className="cursor-pointer">EARRINGS</p>
        <p className="cursor-pointer">PENDANTS</p>
        <p className="cursor-pointer">BRACELETS & BANGLES</p>
        <p className="cursor-pointer">SOLITAIRES</p>
        <p className="cursor-pointer">GOLD COINS</p>
        <p className="cursor-pointer">ALL JEWELLERY</p>
        <p className="cursor-pointer text-green-600">OFFERS</p>
      </div>

      {/* ---------- MOBILE MENU (Dropdown) ---------- */}
      {openMenu && (
        <div className="md:hidden bg-white border-b px-4 py-3 flex flex-col gap-3 text-sm font-semibold">
          <p>NEW ARRIVAL</p>
          <p>RINGS</p>
          <p>EARRINGS</p>
          <p>PENDANTS</p>
          <p>BRACELETS & BANGLES</p>
          <p>SOLITAIRES</p>
          <p>GOLD COINS</p>
          <p>ALL JEWELLERY</p>
          <p className="text-green-600">OFFERS</p>

          {/* Mobile Search */}
          <div className="mt-2 border rounded-full px-3 py-2 flex items-center bg-gray-100">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent w-full outline-none text-sm"
            />
            <span className="text-gray-600">🔍</span>
          </div>
        </div>
      )}

      {/* ---------- LIGHT GREEN CATEGORY HEADER ---------- */}
      <div className="w-full h-[60px] sm:h-[70px] bg-[#B4FFA4] flex justify-between items-center px-3 sm:px-5 mt-1">
        <div className="flex flex-col">
          <h1 className="font-semibold text-[14px] sm:text-[16px] text-[#1E1E1E]">
            Rings 1826 Designs
          </h1>
          <p className="text-[9px] sm:text-[10px] text-gray-700">
            HOME &gt; JEWELLERY &gt; RINGS
          </p>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button className="border px-2 py-1 text-[9px] sm:text-[10px] rounded">ALL</button>
          <button className="bg-white border px-2 py-1 text-[9px] sm:text-[10px] rounded">
            IN STOCK
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header