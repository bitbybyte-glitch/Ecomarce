
import { useState, useEffect } from "react";
import { Users, Check, Plus } from "lucide-react";

interface Author {
  name: string;
  isFollowing: boolean;
  image: string;
}

const TopSellers = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://randomuser.me/api/?results=5"
        );

        const data = await response.json();

        const authorsData: Author[] = data.results.map(
          (user: any) => ({
            name: `${user.name.first} ${user.name.last}`,
            isFollowing: false,
            image: user.picture.medium,
          })
        );

        setAuthors(authorsData);
      } catch (error) {
        console.error("Error fetching authors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFollowClick = (index: number) => {
    setAuthors((prevAuthors) =>
      prevAuthors.map((author, i) =>
        i === index
          ? {
              ...author,
              isFollowing: !author.isFollowing,
            }
          : author
      )
    );
  };

  if (loading) {
    return (
      <div className="w-96 bg-white rounded-3xl shadow-lg p-6">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full" />
              <div className="flex-1 h-4 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-96 bg-white rounded-3xl shadow-lg border border-slate-100 p-6 mt-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Users size={24} className="text-blue-600" />
        <h2 className="text-2xl font-bold text-slate-800">
          Top Sellers
        </h2>
      </div>

      {/* Sellers */}
      <div className="space-y-4">
        {authors.map((author, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={author.image}
                  alt={author.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                />

                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-linear-to-r from-blue-500 to-purple-500 text-white text-xs flex items-center justify-center font-bold">
                  {index + 1}
                </span>
              </div>

              {/* User Info */}
              <div>
                <h3 className="font-semibold text-slate-800">
                  {author.name}
                </h3>

                <p className="text-sm text-slate-500">
                  Top Contributor
                </p>
              </div>
            </div>

            {/* Follow Button */}
            <button
              onClick={() =>
                handleFollowClick(index)
              }
              className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                author.isFollowing
                  ? "bg-green-500 text-white"
                  : "bg-slate-900 text-white hover:bg-blue-600"
              }`}
            >
              {author.isFollowing ? (
                <>
                  <Check size={14} />
                  Following
                </>
              ) : (
                <>
                  <Plus size={14} />
                  Follow
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Footer Button */}
      <button className="w-full mt-6 py-3 rounded-2xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition">
        View All Sellers
      </button>
    </div>
  );
};

export default TopSellers;