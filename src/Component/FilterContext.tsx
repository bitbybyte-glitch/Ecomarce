import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface FilterContextType {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;

  selectedCategory: string;
  setSelectedCategory: React.Dispatch<
    React.SetStateAction<string>
  >;

  minPrice: number | undefined;
  setMinPrice: React.Dispatch<
    React.SetStateAction<number | undefined>
  >;

  maxPrice: number | undefined;
  setMaxPrice: React.Dispatch<
    React.SetStateAction<number | undefined>
  >;

  keyword: string;
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
}

const FilterContext = createContext<
  FilterContextType | undefined
>(undefined);

export const FilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("");
  const [minPrice, setMinPrice] = useState<
    number | undefined
  >(undefined);
  const [maxPrice, setMaxPrice] = useState<
    number | undefined
  >(undefined);
  const [keyword, setKeyword] = useState("");

  return (
    <FilterContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        keyword,
        setKeyword,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error(
      "useFilter must be used within FilterProvider"
    );
  }

  return context;
};