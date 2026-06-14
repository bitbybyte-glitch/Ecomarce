import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
} from "lucide-react";
import { useCart } from "../Component/CartContext";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  images: string[];
}

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) =>
        console.error("Error fetching product:", err)
      );
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <div className="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const discountedPrice = (
    product.price * 1.25
  ).toFixed(2);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 px-5 py-3 bg-white rounded-2xl shadow-md hover:shadow-lg transition"
        >
          ← Back
        </button>

        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 p-6 lg:p-10">
            {/* LEFT SIDE */}
            <div>
              <div className="relative bg-linear-to-br from-slate-100 to-slate-200 rounded-4xl p-8">
                <div className="absolute top-5 left-5">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    25% OFF
                  </span>
                </div>

                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-125 object-contain transition-all duration-500 hover:scale-105"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setSelectedImage(index)
                    }
                    className={`rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-blue-500 scale-105 shadow-lg"
                        : "border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index}`}
                      className="w-24 h-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:sticky lg:top-8 self-start">
              <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                Premium Collection
              </span>

              <h1 className="mt-5 text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mt-5">
                <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                  <Star size={18} fill="currentColor" />
                  {product.rating}
                </div>

                <span className="text-gray-500">
                  2,300+ Reviews
                </span>
              </div>

              {/* Price */}
              <div className="mt-8">
                <div className="flex items-end gap-4">
                  <h2 className="text-5xl font-black text-slate-900">
                    ${product.price}
                  </h2>

                  <span className="text-2xl text-gray-400 line-through">
                    ${discountedPrice}
                  </span>
                </div>

                <p className="mt-2 text-green-600 font-semibold">
                  Save $
                  {(
                    Number(discountedPrice) -
                    product.price
                  ).toFixed(2)}
                </p>
              </div>

              {/* Description */}
              <div className="mt-8 bg-slate-50 rounded-3xl p-6">
                <p className="text-gray-600 leading-8">
                  {product.description}
                </p>
              </div>

              {/* Quantity */}
              <div className="mt-8">
                <h3 className="font-semibold mb-3">
                  Quantity
                </h3>

                <div className="flex items-center w-fit border rounded-2xl overflow-hidden">
                  <button
                    onClick={() =>
                      setQuantity((prev) =>
                        Math.max(1, prev - 1)
                      )
                    }
                    className="px-5 py-3 hover:bg-gray-100"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="px-8 font-bold">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      setQuantity((prev) => prev + 1)
                    }
                    className="px-5 py-3 hover:bg-gray-100"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-4 mt-10">
                <button
                  onClick={() => addToCart(product)}
                  className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition"
                >
                  <ShoppingCart size={20} />
                  Add To Cart
                </button>

                <button
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                  className="py-4 rounded-2xl bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold shadow-lg hover:scale-[1.02] transition"
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <Truck className="mx-auto mb-2" />
                  <p className="text-sm font-medium">
                    Free Shipping
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <ShieldCheck className="mx-auto mb-2" />
                  <p className="text-sm font-medium">
                    Secure Payment
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <RotateCcw className="mx-auto mb-2" />
                  <p className="text-sm font-medium">
                    Easy Returns
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Placeholder */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6">
            Related Products
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl shadow-md p-5 h-64 animate-pulse"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductPage;