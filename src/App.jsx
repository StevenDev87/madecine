export default function App() {
  return (

    <div className="bg-[#f4f4f4] font-sans text-gray-800">

      <header className="bg-white">
        <div className="flex justify-between max-w-7xl mx-auto px-5 py-2 text-xs text-gray-500 border-b border-gray-200">
          <p>▤ Add anything here or just remove it...</p>
          <p>
            <select>
              <option>English ▾</option>
              <option>france ▾</option>
              <option>kinyarwanda ▾</option>
            </select>
          </p>
          <p>
            <select>
              < option>| US Dollar ▾</option>
              < option>tanzania</option>
              < option>UWAN</option>
              < option>FRW</option>
            </select>
          </p>
          <p>| 👤 Login / Register</p>
        </div>

        <div className="flex items-center gap-6 max-w-7xl mx-auto px-5 py-5">
          <h1 className="text-3xl font-extrabold">Steven<span className="text-teal-500">+</span><span className="text-lime-500">✦</span></h1>
          <div className="flex flex-1 h-11 border border-gray-300 rounded overflow-hidden">
            <input placeholder="I'm shopping for ..." className="flex-1 px-3 outline-none text-sm" />
            <button className="bg-teal-500 text-white px-5 text-sm font-bold">SEARCH ⌕</button>
          </div>
          <div className="text-2xl flex gap-4"><span>🛍️</span>\ <span>♡</span><span>⟳</span></div>
        </div>

        <nav className="border-t border-gray-200 flex items-center justify-between max-w-7xl mx-auto px-5">
          <div className="flex items-center gap-6 text-[13px] font-bold">
            <button className="bg-teal-500 text-white px-4 py-3.5">☰ BROWSE CATEGORIES</button>
            <a href="#" className="underline"> <select><option value="medical">HOME ▾</option>
                 
          <option value="medical">MEDICAL - Steven+ Pharmacy</option>
          <option value="fashion">FASHION</option>
          <option value="tshirt">T-SHIRT</option>
          <option value="baby">BABY</option>
          <option value="watches">WATCHES</option>
          <option value="auto">AUTO PARTS</option>
          <option value="accessories">ACCESSORIES</option>
          <option value="shoes">SHOES</option>
          <option value="organic">ORGANIC</option>
          <option value="rtl">RIGHT TO LEFT</option>
        </select></a><a href="#">SHOP ▾</a><a href="#">ELEMENTS ▾</a><a href="#">PAGES ▾</a><a href="#">VENDORS ▾</a>
          </div>
          <p className="text-sm">🎧 +250792102362</p>
        </nav>
      </header>
      <div className="bg-white min-h-screen p-4 md:p-6 font-sans">

        {/* ===== PROMO SECTION - SAME AS PHOTO ===== */}
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="relative bg-[#EFF3F6] rounded-[18px] overflow-hidden min-h-[520px] flex flex-col p-7">
            <p className="text-[#0BB5A6] text-[11px] font-bold tracking-[2.5px] z-10">WEEKEND PROMOTION</p>
            <h2 className="text-[34px] leading-[1.1] mt-4 text-[#222] z-10">
              Nutritional<br />
              <span className="font-extrabold">Shake Mix<br />Rose</span>
            </h2>
            <p className="text-[#7A7A7A] text-[13.5px] leading-[1.6] mt-4 max-w-[210px] z-10">
              Makes a great tasting shake, formulated with all necessary quality protein.
            </p>

           
            <img
              src=""
              alt="Shake"
              className="absolute left-5 bottom-5 w-[170px] h-[210px] object-contain z-20 drop-shadow-xl"
            />
            
            <img
              src=""
              alt="Woman"
              className="absolute right-0 top-0 w-[54%] h-full object-cover"
            />
          </div>

          {/* --- MIDDLE COLUMN --- */}
          <div className="flex flex-col gap-5">

            {/* Top - Health Essentials */}
            <div className="bg-[#EFF1F5] rounded-[18px] overflow-hidden p-6 flex-1 flex flex-col min-h-[250px]">
              <p className="text-[#0BB5A6] text-[11px] font-bold tracking-[2.5px]">SPECIAL OFFER</p>
              <h3 className="font-extrabold text-[22px] leading-[1.1] mt-2 text-[#222]">Health<br />Essentials</h3>
              <div className="flex items-end gap-2 mt-4">
                <span className="text-[#8A8A8A] text-[12px] pb-1">Discount</span>
                <span className="text-[#E67E22] font-extrabold text-[34px] leading-none">50%</span>
              </div>
              <img
                src=""
                alt="Health"
                className="w-full h-[125px] object-cover rounded-[12px] mt-auto"
              />
            </div>

            {/* Bottom - BP Monitor */}
            <div className="bg-[#F8F0E6] rounded-[18px] overflow-hidden p-6 flex-1 relative min-h-[250px]">
              <p className="text-[#0BB5A6] text-[11px] font-bold tracking-[2.5px]">LIMITED EDITION</p>
              <h3 className="font-extrabold text-[22px] leading-[1.15] mt-2 text-[#222] relative z-10">
                Blood<br />Pressure<br />Monitor
              </h3>
              <p className="text-[13px] mt-5 text-[#8A8A8A] relative z-10">
                Sale Off <span className="text-[#E67E22] font-extrabold text-[24px] ml-1">30%</span>
              </p>
              <img
                src=""
                alt="BP Monitor"
                className="absolute right-0 bottom-0 w-[52%] h-[85%] object-cover rounded-tl-[18px]"
              />
            </div>
          </div>

          {/* --- RIGHT CARD --- */}
          <div className="bg-[#EFF3F6] rounded-[18px] overflow-hidden p-7 flex flex-col min-h-[520px]">
            <p className="text-[#0BB5A6] text-[11px] font-bold tracking-[2.5px]">SPECIAL OFFER</p>
            <h3 className="text-[27px] leading-[1.25] mt-4 text-[#222]">
              Place your first<br />Order and get<br />
              <span className="font-extrabold">25% Off on<br />Medicines</span>
            </h3>
            <button className="bg-[#0BB5A6] hover:bg-[#09A294] text-white text-[12px] font-bold px-6 py-[10px] rounded-full w-fit mt-5 shadow-lg shadow-teal-200 transition">
              Shop Now
            </button>
            <img
              src=""
              alt="Medicines"
              className="w-full h-[260px] object-cover rounded-[14px] mt-auto"
            />
          </div>

        </div>
      </div>

 <div className="min-h-screen bg-[#f4f4f4] p-4 md:p-6 max-w-[1400px] mx-auto">

      {/* ===== 1. POPULAR HEALTHCARE PRODUCTS ===== */}
      <section className="bg-white rounded-xl p-5 md:p-7 shadow-sm">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h2 className="text-[20px] md:text-[22px] font-medium text-gray-800">Popular Healthcare Products</h2>
          <div className="flex gap-6 md:gap-8 text-[14px] md:text-[15px]">
            <button className="text-black font-semibold border-b-2 border-black pb-1">Ayush</button>
            <button className="text-gray-400">Mum & Baby</button>
            <button className="text-gray-400">Vitamins & Supplements</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Oral Solution 5 ml</h3><p className="text-[14px] mt-1.5">$41.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-7%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Depura Cal Tablets</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$42.00</span>$39.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-32%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Decongestant Nasal Solution</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$20.00</span>$19.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">K2 Condoms</h3><p className="text-[14px] mt-1.5">$36.00</p><div className="flex justify-center gap-1.5 mt-2"><span className="w-3 h-3 rounded-full bg-[#4CAF50]"></span><span className="w-3 h-3 rounded-full bg-[#CDDC39]"></span><span className="text-[12px]">+2</span></div></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-30%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Nestle Nan Excella</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$55.00</span>$39.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-red-600">NEW</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-14%</span></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Buddsbuddy Ultra Thin</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$29.00</span>$25.00</p></div>
        </div>
      </section>

    
      <section className="bg-white rounded-xl p-5 md:p-7 shadow-sm mt-5">
        <div className="flex justify-between items-center mb-6"><h2 className="text-[20px] md:text-[22px] font-medium text-gray-800">Shop by Health Concerns</h2><button className="flex items-center gap-2 text-[14px] font-medium">See All<span className="w-5 h-5 bg-[#00A8A0] text-white rounded-full flex items-center justify-center text-[12px]">→</span></button></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🫀</span><span className="text-[14px] font-medium">Cardiac</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🫁</span><span className="text-[14px] font-medium">Respiratory</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🤧</span><span className="text-[14px] font-medium">Coughing</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🤧</span><span className="text-[14px] font-medium">Sneeze</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🫄</span><span className="text-[14px] font-medium">Stomach</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🤧</span><span className="text-[14px] font-medium">Runny Noise</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🤒</span><span className="text-[14px] font-medium">Sick</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🦷</span><span className="text-[14px] font-medium">Toothache</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🤒</span><span className="text-[14px] font-medium">Fever</span></div>
          <div className="flex items-center gap-3 border border-gray-100 rounded-md px-4 py-4 cursor-pointer hover:border-teal-500"><span className="text-[32px]">🧠</span><span className="text-[14px] font-medium">Headache</span></div>
        </div>
      </section>

      <section className="mt-5 rounded-md bg-[#1AA7A0] px-6 md:px-10 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-wrap items-center gap-4 md:gap-8"><h2 className="text-white text-[28px] md:text-[32px] font-extrabold">Steven<span className="text-yellow-400 text-[18px] align-super">+</span><span className="text-yellow-300 text-[14px] font-bold ml-1">Plus</span></h2><p className="text-white text-[13px] md:text-[14px]">Save flat <span className="text-[20px]">25%</span> extra on medicines & enjoy <span className="font-bold">FREE</span> delivery with PLUS membership</p></div>
        <div className="flex items-center gap-6"><span className="text-[48px] hidden md:block">🎁</span><button className="bg-yellow-400 text-black text-[13px] font-bold px-3 py-2 rounded">View more</button></div>
      </section>

     
      <section className="bg-white rounded-xl p-5 md:p-7 shadow-sm mt-5">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8"><h2 className="text-[20px] md:text-[22px] font-medium text-gray-800">Recommended For You</h2><div className="flex gap-6 md:gap-8 text-[14px] md:text-[15px]"><button className="text-black font-semibold border-b-2 border-black pb-1">Covid Essentials</button><button className="text-gray-400">Nutrition</button><button className="text-gray-400">Beauty</button></div></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-24%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Baby Liquid Cleanser</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$25.00</span>$19.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Natures Velvet Vitamin C</h3><p className="text-[14px] mt-1.5">$26.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-red-600">NEW</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-11%</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Multivitamin Effervescent</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$18.00</span>$16.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Hygiene Body Wash</h3><p className="text-[14px] mt-1.5">$34.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-26%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Dettol Soap</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$39.00</span>$29.00</p></div>
          <div className="text-center cursor-pointer hover:-translate-y-1 transition"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-17%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Psoronorm Cell Repair Oil</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$35.00</span>$29.00</p></div>
        </div>
      </section>

   
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
        <div className="bg-white rounded-xl p-5 shadow-sm flex justify-between items-center min-h-[170px]"><div><h3 className="text-[19px] leading-[1.3] text-gray-800">Collagen<br />& Perfomance</h3><button className="bg-[#00A8A0] text-white text-[12px] font-medium px-3 py-1.5 rounded mt-4">Shop Now</button></div><img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80" className="w-[160px] h-[140px] object-cover rounded-lg" /></div>
        <div className="bg-[#FFD84D] rounded-xl p-5 shadow-sm flex justify-between items-center min-h-[170px]"><div><h3 className="text-[19px] leading-[1.3] font-semibold text-gray-900">Skin care<br />Nutrient Rangle</h3><p className="text-[15px] mt-1">Sale Off <span className="text-[24px] font-medium">30%</span></p><button className="bg-[#00A8A0] text-white text-[12px] font-medium px-3 py-1.5 rounded mt-2">Shop Now</button></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="w-[120px] h-[140px] object-contain" /></div>
        <div className="bg-white rounded-xl p-5 shadow-sm flex justify-between items-center min-h-[170px]"><div><h3 className="text-[19px] leading-[1.3] text-gray-800">Organic<br />& Gluten Free</h3><button className="bg-[#00A8A0] text-white text-[12px] font-medium px-3 py-1.5 rounded mt-4">Shop Now</button></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="w-[160px] h-[140px] object-cover rounded-lg" /></div>
      </div>

   
      <section className="bg-white rounded-xl p-5 md:p-7 shadow-sm mt-5">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8"><h2 className="text-[20px] md:text-[22px] font-medium text-gray-800">Picked By Steven</h2><div className="flex gap-6 md:gap-8 text-[14px] md:text-[15px]"><button className="text-black font-semibold border-b-2 border-black pb-1">Latest Products</button><button className="text-gray-400">Best Seller</button><button className="text-gray-400">Featured</button></div></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="text-center cursor-pointer"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Oral Solution 5 ml</h3><p className="text-[14px] mt-1.5">$41.00</p></div>
          <div className="text-center cursor-pointer"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-7%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Depura Cal Tablets</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$42.00</span>$39.00</p></div>
          <div className="text-center cursor-pointer"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-32%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Decongestant Nasal Solution</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$20.00</span>$19.00</p></div>
          <div className="text-center cursor-pointer"><div className="h-[48px]"></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">K2 Condoms</h3><p className="text-[14px] mt-1.5">$36.00</p></div>
          <div className="text-center cursor-pointer"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-30%</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#D9A441]">LIMITED</span></div><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Nestle Nan Excella</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$50.00</span>$39.00</p></div>
          <div className="text-center cursor-pointer"><div className="flex flex-col items-start gap-1.5 h-[48px] ml-2"><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-red-600">NEW</span><span className="text-[11px] font-bold text-white px-2.5 py-[3px] rounded-full bg-[#7CB342]">-14%</span></div><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" className="h-[150px] w-full object-contain mx-auto" /><h3 className="text-[14px] mt-4">Buddsbuddy Ultra Thin</h3><p className="text-[14px] mt-1.5"><span className="line-through text-gray-400 mr-2">$29.00</span>$25.00</p></div>
        </div>
      </section>


      <section className="bg-white rounded-xl px-6 py-4 shadow-sm mt-5 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-4"><span className="text-[36px]">🛒</span><p className="text-[13px] md:text-[14px] text-gray-800">Order medicines and get same-day delivery. <span className="font-bold">100% Secure</span> delivery without contacting the courier</p></div>
        <button className="bg-[#00A8A0] text-white text-[12px] font-medium px-4 py-2 rounded">Order Now</button>
      </section>

      <section className="bg-white rounded-xl p-5 md:p-7 shadow-sm mt-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-[19px] font-semibold text-gray-900 mb-6">Newest Products</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Zingavita Vitamin-C Amla</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1">$25.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Nutrition Probiotic</h3><p className="text-[13px] mt-1">$16.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Natures Velvet Vitamin C</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1">$26.00</p></div></div>
            </div>
          </div>
   
          <div>
            <h2 className="text-[19px] font-semibold text-gray-900 mb-6">Best Selling</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">K2 Condoms</h3><p className="text-[12px] text-orange-400 mt-1">★★★★<span className="text-gray-300">★</span></p><p className="text-[13px] mt-1">$36.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Buddsbuddy Ultra Thin</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1"><span className="line-through text-gray-400 mr-2">$29.00</span>$25.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Baby Liquid Cleanser</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1"><span className="line-through text-gray-400 mr-2">$25.00</span>$19.00</p></div></div>
            </div>
          </div>
         
          <div>
            <h2 className="text-[19px] font-semibold text-gray-900 mb-6">On Sale</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Nestle Nan Excella</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1"><span className="line-through text-gray-400 mr-2">$55.00</span>$39.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Buddsbuddy Ultra Thin</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1"><span className="line-through text-gray-400 mr-2">$29.00</span>$25.00</p></div></div>
              <div className="flex gap-4 items-start cursor-pointer"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80" className="w-[60px] h-[60px] object-contain" /><div><h3 className="text-[13px] font-medium text-gray-800">Baby Liquid Cleanser</h3><p className="text-[12px] text-orange-400 mt-1">★★★★★</p><p className="text-[13px] mt-1"><span className="line-through text-gray-400 mr-2">$25.00</span>$19.00</p></div></div>
            </div>
          </div>
        </div>
      </section>

     
      <section className="mt-8">
        <h2 className="text-[20px] font-medium text-gray-800">Advice From Health Experts</h2>
        <p className="text-[13px] italic text-gray-500 mt-1">The freshest and most exciting news</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-5">
          <div className="cursor-pointer"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80" className="w-full h-[220px] object-cover" /><p className="text-[10px] tracking-widest text-gray-400 mt-3">MEDICAL</p><h3 className="text-[14px] font-medium text-gray-900 leading-snug mt-1">What Does An ENT Specialist Do?</h3><p className="text-[11px] text-gray-400 mt-2">📅 08 November &nbsp;|&nbsp; 👤 Steven+</p></div>
          <div className="cursor-pointer"><img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=400&q=80" className="w-full h-[220px] object-cover" /><p className="text-[10px] tracking-widest text-gray-400 mt-3">MEDICAL</p><h3 className="text-[14px] font-medium text-gray-900 leading-snug mt-1">Highest Paid Nursing Specialities</h3><p className="text-[11px] text-gray-400 mt-2">📅 08 November &nbsp;|&nbsp; 👤 Steven+</p></div>
          <div className="cursor-pointer"><img src="https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=400&q=80" className="w-full h-[220px] object-cover" /><p className="text-[10px] tracking-widest text-gray-400 mt-3">MEDICAL</p><h3 className="text-[14px] font-medium text-gray-900 leading-snug mt-1">Is the COVID-19 Vaccine Safe?</h3><p className="text-[11px] text-gray-400 mt-2">📅 08 November &nbsp;|&nbsp; 👤 Steven+</p></div>
          <div className="cursor-pointer"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80" className="w-full h-[220px] object-cover" /><p className="text-[10px] tracking-widest text-gray-400 mt-3">MEDICAL</p><h3 className="text-[14px] font-medium text-gray-900 leading-snug mt-1">Physician Assistant (PA) Salaries in 2021</h3><p className="text-[11px] text-gray-400 mt-2">📅 08 November &nbsp;|&nbsp; 👤 Steven+</p></div>
          <div className="cursor-pointer"><img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80" className="w-full h-[220px] object-cover" /><p className="text-[10px] tracking-widest text-gray-400 mt-3">MEDICAL</p><h3 className="text-[14px] font-medium text-gray-900 leading-snug mt-1">How to Get Into Medical School?</h3><p className="text-[11px] text-gray-400 mt-2">📅 08 November &nbsp;|&nbsp; 👤 Steven+</p></div>
        </div>
        <div className="flex justify-center gap-2 mt-6"><span className="w-5 h-1.5 bg-[#00A8A0] rounded-full"></span><span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span></div>
      </section>


      <footer className="bg-white rounded-xl p-6 md:p-10 mt-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-[26px] font-extrabold text-gray-900">Steven<span className="text-red-500">.</span></h2>
          <p className="text-[13px] text-gray-600 mt-4 leading-relaxed">Kibuye, Western Province<br />Rwanda</p>
          <p className="text-[13px] text-gray-600 mt-2">(+250) 792102362</p>
          <p className="text-[13px] text-gray-600 mt-2">stevenbyiringiro87@gmail.com</p>
          <p className="text-[13px] text-gray-600 mt-1">www.stevenplus.rw</p>
          <div className="flex gap-4 mt-4 text-gray-600 text-[14px]"><span className="cursor-pointer">𝕏</span><span className="cursor-pointer font-bold">f</span><span className="cursor-pointer">✉️</span><span className="cursor-pointer">📷</span></div>
        </div>
        <div>
          <h3 className="text-[14px] font-semibold text-gray-800 mb-4">Information</h3>
          <ul className="space-y-3 text-[13px] text-gray-600"><li className="cursor-pointer hover:text-teal-600">Delivery Information</li><li className="cursor-pointer hover:text-teal-600">Privacy Policy</li><li className="cursor-pointer hover:text-teal-600">Terms & Condition</li><li className="cursor-pointer hover:text-teal-600">Search Terms</li><li className="cursor-pointer hover:text-teal-600">Order & Return</li></ul>
        </div>
        <div>
          <h3 className="text-[14px] font-semibold text-gray-800 mb-4">Need help</h3>
          <ul className="space-y-3 text-[13px] text-gray-600"><li className="cursor-pointer hover:text-teal-600">Customer Service</li><li className="cursor-pointer hover:text-teal-600">Privacy Policy</li><li className="cursor-pointer hover:text-teal-600">Terms & Condition</li><li className="cursor-pointer hover:text-teal-600">Best Seller</li><li className="cursor-pointer hover:text-teal-600">Manufactures</li></ul>
        </div>
        <div>
          <h3 className="text-[14px] font-semibold text-gray-800 mb-4">Newsletter</h3>
          <p className="text-[13px] text-gray-600">Get instant updates about our new products and special promos!</p>
          <input type="email" placeholder="Enter your email here" className="w-full border-b border-gray-200 py-2 mt-4 text-[13px] outline-none focus:border-teal-500" />
          <button className="bg-[#00A8A0] hover:bg-[#00918A] text-white text-[11px] font-bold tracking-wider px-5 py-2.5 rounded mt-4">SUBSCRIBE</button>
        </div>
      </footer>

      <p className="text-center text-[12px] text-gray-500 mt-6">© 2026 Steven+ Pharmacy - Created by Byiringiro Steven | Kibuye, Rwanda - ALL DONE ✅</p>

    </div>
</div>
  

  

  );
}