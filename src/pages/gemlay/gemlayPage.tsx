

import { useState } from 'react';
import Header from './component/Header'
import { Card } from './component/card';
import { Footer } from './component/Footer';



const products = [
  {
    id: 1,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "NEW" as const,
  },
  {
    id: 2,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "LIMITED DEAL" as const,
  },
  {
    id: 3,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "NEW" as const,
  },
  {
    id: 4,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "" as const,
  },
  // Add more products here

  {
    id: 5,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "NEW" as const,
  },
  {
    id: 6,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "LIMITED DEAL" as const,
  },
  {
    id: 7,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "NEW" as const,
  },
  {
    id: 8,
    name: "Yemerally Wings Diamond Pendant",
    price: "₹22,32,336",
    originalPrice: "₹32,32,336",
    discount: "10 % off on Making Charges",
    tag: "" as const,
  },
];


export default function GemlayPage() {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-full mx-auto px-4 py-8">
        <div className="flex gap-8 relative">
          {/* Sidebar */}
          <aside
            className={`${
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-80 bg-white shadow-xl lg:shadow-none transition-transform duration-300 overflow-y-auto pb-20 lg:pb-0 pt-24 lg:pt-0`}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">FILTERS</h2>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden text-3xl font-light"
                >
                  ×
                </button>
              </div>

              {/* Filters content */}
              <div className="space-y-8">
                <div>
                  <h3 className="font-semibold mb-4">PRICE</h3>
                  {['Below ₹ 10,001 (2)', '₹ 10,001 - ₹ 15,000 (2)', '₹ 15,001 - ₹ 20,000 (22)'].map(
                    (item) => (
                      <label key={item} className="flex items-center gap-3 py-2">
                        <input type="checkbox" className="w-5 h-5 text-green-600 rounded" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </label>
                    )
                  )}
                </div>

                <div>
                  <h3 className="font-semibold mb-4">PRODUCT TYPE</h3>
                  {['Rings (589)', 'Earrings (324)', 'Pendants (83)'].map((item) => (
                    <label key={item} className="flex items-center gap-3 py-2">
                      <input type="checkbox" className="w-5 h-5 text-green-600 rounded" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold mb-4">WEIGHT RANGE</h3>
                  {['0 grams - 2 grams (589) ', '2 grams - 5 grams (324)', '5 grams - 10 grams (81)'].map((item) => (
                    <label key={item} className="flex items-center gap-3 py-2">
                      <input type="checkbox" className="w-5 h-5 text-green-600 rounded" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold mb-4">MATERIAL</h3>
                  {['Diamond (589) ', 'Gold (324)', 'Solitaire (81)'].map((item) => (
                    <label key={item} className="flex items-center gap-3 py-2">
                      <input type="checkbox" className="w-5 h-5 text-green-600 rounded" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold mb-4">METAL COLOUR</h3>
                  {['Yellow Gold (589) ', 'White Gold (324)', 'Rose Gold (81)'].map((item) => (
                    <label key={item} className="flex items-center gap-3 py-2">
                      <input type="checkbox" className="w-5 h-5 text-green-600 rounded" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full mt-10 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700">
                More Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden fixed bottom-6 right-6 z-50 bg-green-600 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-2 text-lg font-semibold shadow-green-600/50"
            >
              Filters
            </button>

            {/* Overlay */}
            {isSidebarOpen && (
              <div
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              />
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>

      <div
        className="
          w-full
          h-auto
          relative
          left-[-3px]
          opacity-100
          bg-[linear-gradient(103.15deg,rgba(255,214,139,0.102)_-6.51%,rgba(255,213,136,0.2)_-6.51%,rgba(255,255,255,0.2)_25.36%,rgba(255,255,255,0.2)_75.32%,rgba(253,145,73,0.2)_144.17%)]
          p-6
        "
      >
        <div>
          <h1 className="text-xl font-bold mb-2">Buy Diamond Earrings Online and Glamourise Your Look Instantly!</h1>
          <h4 className="text-sm leading-relaxed">Garnet Lanee is the go-to destination for fashionable and elegant diamond earrings. Our extensive selection of gorgeous diamond earrings comes in various styles and designs to suit any occasion. Whether looking for the perfect gift to express your love or searching for the perfect statement piece to add a touch of sparkle to your outfit, our expertly crafted diamond earrings can provide the perfect solution. Our latest diamond earrings feature a range of shapes and sizes, from classic solitaires to more intricate designs. With various settings and finishes, you can find the perfect pair to match your style. Garnet Lanee is the perfect place to find beautiful, timeless diamond ke earrings.
            </h4>
        </div>
      </div>

      <div className="flex flex-col w-full mt-10 pb-8">
        <h1 className="text-2xl font-bold mb-6 text-center">FAQS</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center">

          {/* LEFT */}
          <div className="flex flex-col gap-4 w-full items-center">

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">
                What to look for when buying Diamond Earrings?
              </p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">How can I track my order?</p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">Do you deal with Conflict Free diamonds?</p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">
                Can I get a lifetime exchange service on my diamond earrings?
              </p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">Are these diamond earrings comfortable to wear?</p>
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4 w-full items-center">

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">
                What are the different payment modes available if I purchase online?
              </p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">Are these diamond earrings certified?</p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">
                Can I customise the metal, colour, clarity, carat weight, gemstone, etc., in a design?
              </p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">Do you provide PAN India shipping?</p>
            </div>

            <div className="w-full max-w-[640px] rounded-[15px] border px-4 py-3">
              <p className="font-medium">
                How long does it take to design a piece of custom jewellery?
              </p>
            </div>

          </div>

        </div>
      </div>


      <div
        className="w-full min-h-[1330px] px-6 py-10"
        style={{
          background:
            "linear-gradient(103.15deg, rgba(255,214,139,0.102) -6.51%, rgba(255,213,136,0.2) -6.51%, rgba(255,255,255,0.2) 25.36%, rgba(255,255,255,0.2) 75.32%, rgba(253,145,73,0.2) 144.17%)",
        }}
      >
        <div className="space-y-10">
          
          <div>
            <h1 className="text-xl font-bold mb-2">
              Glam Up with the Latest Diamond Earrings at Garnet Lanee
            </h1>
            <h4 className="text-sm leading-relaxed">
              When it comes to dressing up, nothing can elevate your look quite like a beautiful pair of diamond earrings. Garnet Lanee is the perfect place to get your sparkly fix. Our selection of the latest diamond earrings features fresh styles and trends, so you can truly stand out. Be it a classic pair of diamond studs, or something bold and daring, you will undoubtedly find something that will make you feel glamorous. And that’s not it; you will find an enormous selection befitting your budget. 

We have everything from classic and delicate single-stone diamond studs to modern, glittering statement earrings. And with free shipping and free returns, you can shop with confidence. So don't wait; buy diamond earrings online at Garnet Lanee to get glamourised and shine with the latest diamond earrings today!
            </h4>
            <hr className="mt-6 border-gray-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold mb-2">
              Buy Diamond Earrings Online from Garnet Lanee’s Latest Collection
            </h1>
            <h4 className="text-sm leading-relaxed">
              When it comes to dressing up, nothing can elevate your look quite like a beautiful pair of diamond earrings. Garnet Lanee is the perfect place to get your sparkly fix. Our selection of the latest diamond earrings features fresh styles and trends, so you can truly stand out. Be it a classic pair of diamond studs, or something bold and daring, you will undoubtedly find something that will make you feel glamorous. And that’s not it; you will find an enormous selection befitting your budget. 

We have everything from classic and delicate single-stone diamond studs to modern, glittering statement earrings. And with free shipping and free returns, you can shop with confidence. So don't wait; buy diamond earrings online at Garnet Lanee to get glamourised and shine with the latest diamond earrings today!
            </h4>
            <hr className="mt-6 border-gray-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold mb-2">
              Buy Gold Diamond Earrings from Garnet Lanee and Stand Out in the Crowd!
            </h1>
            <h4 className="text-sm leading-relaxed">
              When it comes to dressing up, nothing can elevate your look quite like a beautiful pair of diamond earrings. Garnet Lanee is the perfect place to get your sparkly fix. Our selection of the latest diamond earrings features fresh styles and trends, so you can truly stand out. Be it a classic pair of diamond studs, or something bold and daring, you will undoubtedly find something that will make you feel glamorous. And that’s not it; you will find an enormous selection befitting your budget. 

We have everything from classic and delicate single-stone diamond studs to modern, glittering statement earrings. And with free shipping and free returns, you can shop with confidence. So don't wait; buy diamond earrings online at Garnet Lanee to get glamourised and shine with the latest diamond earrings today!
            </h4>
            <hr className="mt-6 border-gray-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold mb-2">
              Invest in Elegant and Latest Diamond Earrings to Last a Lifetime
            </h1>
            <h4 className="text-sm leading-relaxed">
              When it comes to dressing up, nothing can elevate your look quite like a beautiful pair of diamond earrings. Garnet Lanee is the perfect place to get your sparkly fix. Our selection of the latest diamond earrings features fresh styles and trends, so you can truly stand out. Be it a classic pair of diamond studs, or something bold and daring, you will undoubtedly find something that will make you feel glamorous. And that’s not it; you will find an enormous selection befitting your budget. 

We have everything from classic and delicate single-stone diamond studs to modern, glittering statement earrings. And with free shipping and free returns, you can shop with confidence. So don't wait; buy diamond earrings online at Garnet Lanee to get glamourised and shine with the latest diamond earrings today!
            </h4>
            <hr className="mt-6 border-gray-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold mb-2">
              Buy Diamond ke Earrings and Shine Bright like a Diamond
            </h1>
            <h4 className="text-sm leading-relaxed">
              When it comes to dressing up, nothing can elevate your look quite like a beautiful pair of diamond earrings. Garnet Lanee is the perfect place to get your sparkly fix. Our selection of the latest diamond earrings features fresh styles and trends, so you can truly stand out. Be it a classic pair of diamond studs, or something bold and daring, you will undoubtedly find something that will make you feel glamorous. And that’s not it; you will find an enormous selection befitting your budget. 

We have everything from classic and delicate single-stone diamond studs to modern, glittering statement earrings. And with free shipping and free returns, you can shop with confidence. So don't wait; buy diamond earrings online at Garnet Lanee to get glamourised and shine with the latest diamond earrings today!
            </h4>
            <hr className="mt-6 border-gray-300" />
          </div>

          <div>
            <h1 className="text-xl font-bold mb-2">
              Buy Gold Diamond Earrings Designs Representing Our Traditions
            </h1>
            <h4 className="text-sm leading-relaxed">
              We are proud to present our collection of gold and diamond ke earrings, each designed to capture India's beauty and tradition. These exquisite jewels feature intricate patterns that allow  


The collection includes the latest diamond earrings in various designs, from simple and elegant to vibrant and bold. All the pieces are crafted with the highest quality materials, so you can be sure each earring will last for years. All the pieces come with a Certificate of Authenticity, so you know you're getting a genuine product. 
Whether you're looking for a touch of elegance or a bold statement, there is something for everyone. You will find something to love at Garnet Lanee, no matter your style or budget. So make your way to our online store and buy real diamond earrings to sway heads.
            </h4>
          </div>

        </div>
      </div>

        <Footer/>

    </div>
  );
}