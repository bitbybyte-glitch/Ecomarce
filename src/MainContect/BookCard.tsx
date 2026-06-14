import { Link } from "react-router-dom";
import { useCart } from "../Component/CartContext";

interface BookCardProps {
  id: number;
  title: string;
  image: string;
  price: number;
}

const BookCard: React.FC<BookCardProps> = ({ id, title, image, price }) => {
  const { addToCart } = useCart();

  return (
  <Link to={`/product/${id}`}>
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
      
      <div className="relative bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute top-3 right-3">
          <button className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-red-500 hover:text-white transition">
            ❤️
          </button>
        </div>
      </div>

      <div className="p-5">
        <h2 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2">
          {title}
        </h2>

        <div className="flex items-center gap-1 text-yellow-400 mb-3">
          ⭐⭐⭐⭐⭐
          <span className="text-gray-500 text-sm">(4.8)</span>
        </div>

       <div className="flex justify-between items-center mt-4">
  <div>
    <p className="text-2xl font-bold text-blue-600">
      ${price}
    </p>

    <p className="text-sm text-gray-400 line-through">
      ${(price * 1.2).toFixed(2)}
    </p>

    <span className="text-xs text-green-600 font-medium">
      20% OFF
    </span>
  </div>
  <button
  onClick={() =>
    addToCart({
      id: id,
      title: title,
      thumbnail: image,
      price: price,
    })
  }
  className="bg-black text-white px-4 py-2 rounded-md mt-2 w-full"
>
  Add To Cart
</button>

  <button className="px-6 py-3 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
    Buy Now
  </button>
</div>
      </div>
    </div>
  </Link>
);
};

export default BookCard;