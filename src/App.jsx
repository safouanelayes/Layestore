import React, { useState, useRef } from 'react';

const App = () => {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const cartIdCounter = useRef(0);

  const products = [
    {
      id: 1,
      name: "فستان أطفال",
      oldPrice: 1500,
      newPrice: 500,
      category: "أطفال",
      images: ["https://images.unsplash.com/photo-1599508704512-2f19efd1e35f", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"],
      colors: ["أحمر", "أزرق", "وردي"],
      sizes: ["S", "M", "L"],
    },
    {
      id: 2,
      name: "قميص رجالي",
      oldPrice: 3000,
      newPrice: 1800,
      category: "رجال",
      images: ["https://images.unsplash.com/photo-1563389236-2f6c6c2e68c0", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"],
      colors: ["أسود", "أبيض", "رمادي"],
      sizes: ["M", "L", "XL"],
    },
    {
      id: 3,
      name: "حقيبة نسائية",
      oldPrice: 2500,
      newPrice: 1200,
      category: "نساء",
      images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"],
      colors: ["بني", "أسود", "ذهبي"],
      sizes: [],
    },
    {
      id: 4,
      name: "جاكيت شتوي",
      oldPrice: 4000,
      newPrice: 2500,
      category: "شتاء",
      images: ["https://images.unsplash.com/photo-1577219491135-8425a4c0b0b1", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"],
      colors: ["أسود", "كحلي", "أخضر"],
      sizes: ["L", "XL"],
    }
  ];

  const addToCart = (product) => {
    if (product.colors.length > 0 && !selectedColor) {
      alert("يرجى اختيار لون.");
      return;
    }
    if (product.sizes.length > 0 && !selectedSize) {
      alert("يرجى اختيار حجم.");
      return;
    }
    cartIdCounter.current += 1;
    setCart([...cart, { ...product, cartItemId: cartIdCounter.current, color: selectedColor, size: selectedSize }]);
    alert("تم إضافة المنتج إلى السلة!");
    setSelectedProduct(null);
    setSelectedColor('');
    setSelectedSize('');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-pink-600">layesstore</h1>
          <nav className="hidden md:flex space-x-6">
            <button onClick={() => setActiveTab('home')} className={`font-medium ${activeTab === 'home' ? 'text-pink-600' : 'text-gray-700'}`}>الرئيسية</button>
            <button onClick={() => setActiveTab('products')} className={`font-medium ${activeTab === 'products' ? 'text-pink-600' : 'text-gray-700'}`}>المنتجات</button>
            <button onClick={() => setActiveTab('offers')} className={`font-medium ${activeTab === 'offers' ? 'text-pink-600' : 'text-gray-700'}`}>العروض</button>
            <button onClick={() => setActiveTab('cart')} className={`font-medium ${activeTab === 'cart' ? 'text-pink-600' : 'text-gray-700'}`}>
              السلة ({cart.length})
            </button>
          </nav>
          <button className="md:hidden text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Home Section */}
        {activeTab === 'home' && (
          <section className="text-center py-16">
            <h2 className="text-4xl font-bold mb-4 text-pink-600">مرحبا بك في layesstore</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              اكتشف أحدث الصيحات بأسعار لا تُقاوم. تسوق الآن واستمتع بتجربة تسوق مريحة وآمنة.
            </p>
            <button 
              onClick={() => setActiveTab('products')}
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300"
            >
              استعرض المنتجات
            </button>
          </section>
        )}

        {/* Products Section */}
        {activeTab === 'products' && (
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center text-pink-600">المنتجات</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <img src={product.images[0]} alt={product.name} className="w-full h-64 object-cover" />
                  <div className="p-4">
                    <span className="text-sm text-gray-500">{product.category}</span>
                    <h3 className="text-lg font-semibold mt-1">{product.name}</h3>
                    <div className="flex items-center mt-2">
                      <span className="text-red-500 line-through text-sm ml-2">{product.oldPrice} دينار جزائري</span>
                      <span className="text-pink-600 font-bold text-lg">{product.newPrice} دينار جزائري</span>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="mt-4 w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-md transition duration-300"
                    >
                      عرض التفاصيل
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Offers Section */}
        {activeTab === 'offers' && (
          <section className="text-center py-16 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
            <h2 className="text-3xl font-bold mb-4 text-pink-600">العروض الخاصة</h2>
            <p className="text-xl text-gray-800 mb-8">علي مزلت بعيد بعيد 😂😂</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-2">خصم 50% على جميع الملابس</h3>
                <p className="text-sm text-gray-600">لكل من يشتري أكثر من قطعتين</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-2">هدية مجانية مع كل طلبية</h3>
                <p className="text-sm text-gray-600">اختر من بين مجموعة من الهدايا الرائعة</p>
              </div>
            </div>
          </section>
        )}

        {/* Cart Section */}
        {activeTab === 'cart' && (
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center text-pink-600">سلتك</h2>
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600">لا توجد منتجات في سلتك حالياً</p>
                <button 
                  onClick={() => setActiveTab('products')}
                  className="mt-4 bg-pink-600 hover:bg-pink-700 text-white py-2 px-6 rounded-md transition duration-300"
                >
                  تصفح المنتجات
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="bg-white p-4 rounded-lg shadow-md flex items-center">
                    <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover rounded" />
                    <div className="mr-4 flex-grow">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p>اللون: {item.color || 'غير محدد'} - الحجم: {item.size || 'غير محدد'}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-pink-600">{item.newPrice} دينار جزائري</p>
                    </div>
                  </div>
                ))}
                <div className="bg-white p-6 rounded-lg shadow-md text-left">
                  <h3 className="text-xl font-bold mb-4">إجمالي السعر: {cart.reduce((sum, item) => sum + item.newPrice, 0)} دينار جزائري</h3>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-semibold transition duration-300">
                    الدفع بالبطاقة الذهبية
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Product Details Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="float-left text-gray-500 hover:text-gray-800 text-2xl"
                >
                  ×
                </button>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/2">
                    <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-auto rounded" />
                    <div className="flex gap-2 mt-2">
                      {selectedProduct.images.map((image, i) => (
                        <img key={i} src={image} alt={`${selectedProduct.name} ${i}`} className="w-16 h-16 object-cover rounded cursor-pointer border border-pink-300" />
                      ))}
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <h2 className="text-2xl font-bold text-pink-600 mb-2">{selectedProduct.name}</h2>
                    <p className="text-gray-600 mb-4">{selectedProduct.category}</p>
                    <div className="flex items-center mb-4">
                      <span className="text-red-500 line-through text-sm mr-2">{selectedProduct.oldPrice} دينار جزائري</span>
                      <span className="text-pink-600 font-bold text-xl">{selectedProduct.newPrice} دينار جزائري</span>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">اللون:</label>
                      <div className="flex gap-2">
                        {selectedProduct.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-3 py-1 rounded-full text-sm ${
                              selectedColor === color
                                ? "bg-pink-600 text-white"
                                : "bg-gray-200 text-gray-800"
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                    {selectedProduct.sizes.length > 0 && (
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">الحجم:</label>
                        <div className="flex gap-2">
                          {selectedProduct.sizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`px-3 py-1 rounded-full text-sm ${
                                selectedSize === size
                                  ? "bg-pink-600 text-white"
                                  : "bg-gray-200 text-gray-800"
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <button
                      onClick={() => addToCart(selectedProduct)}
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-md font-semibold transition duration-300 mt-4"
                    >
                      إضافة للسلة
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold text-pink-600">layesstore</h2>
              <p className="text-gray-600 mt-1">تسوق بكل ثقة وأمان</p>
            </div>
            <div className="text-gray-600 text-sm">
              © {new Date().getFullYear()} layesstore. جميع الحقوق محفوظة.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
