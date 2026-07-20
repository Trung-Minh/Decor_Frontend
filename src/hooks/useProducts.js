// client/src/hooks/useProducts.jsx
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProductsApi } from "../apis/product.api";
import { getCategoriesApi } from "../apis/category.api";
import {
  GridView,
  Weekend,
  Lightbulb,
  LocalFlorist,
  CropOriginal,
  AutoAwesome,
  Chair,
} from "@mui/icons-material";

const categoryIconMap = {
  "Living Room": Weekend,
  Lighting: Lightbulb,
  "Vases & Planters": LocalFlorist,
  "Wall Art": CropOriginal,
  Decorative: AutoAwesome,
  Furniture: Chair,
};

export function useProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";

  // STATES
  const [productsData, setProductsData] = useState([]);
  const [categories, setCategories] = useState([
    { id: "all", name: "All Products", icon: GridView, itemCount: 0 },
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [priceFilters, setPriceFilters] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // FETCH API
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const catData = await getCategoriesApi();
        const formattedCats = catData.map((cat) => ({
          id: cat._id,
          name: cat.name,
          icon: categoryIconMap[cat.name] || GridView,
          itemCount: cat.itemCount || 0,
        }));
        setCategories([
          {
            id: "all",
            name: "Tất cả sản phẩm",
            icon: GridView,
            itemCount: formattedCats.reduce((a, b) => a + b.itemCount, 0),
          },
          ...formattedCats,
        ]);

        const prodData = await getProductsApi();
        const formattedProducts = prodData.map((item) => {
          const thumbnailObj =
            item.images?.find((img) => img.is_thumbnail) || item.images?.[0];
          return {
            id: item._id,
            name: item.name,
            price: item.price,
            originalPrice: item.price * 1.2,
            rating: 5,
            image: thumbnailObj
              ? thumbnailObj.image_url
              : "/images/placeholder.jpg",
            isNew: true,
            category_id: item.category?._id,
            colors: item.colors || [],
            sizes: item.sizes?.map((size) => size.name) || [],
          };
        });
        setProductsData(formattedProducts);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePriceToggle = (range) => {
    setPriceFilters((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range],
    );
  };

  // LOGIC LỌC & SẮP XẾP
  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category_id === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesPrice =
      priceFilters.length === 0 ||
      priceFilters.some((range) => {
        if (range === "under50k") return product.price < 50000;
        if (range === "50k-100k")
          return product.price >= 50000 && product.price <= 100000;
        if (range === "100k-200k")
          return product.price > 100000 && product.price <= 200000;
        if (range === "over200k") return product.price > 200000;
        return false;
      });

    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const currentCategory = categories.find((c) => c.id === selectedCategory);

  // Return tất cả các state và hàm ra ngoài để Component sử dụng
  return {
    categories,
    selectedCategory,
    setSearchParams,
    priceFilters,
    handlePriceToggle,
    isMobileFilterOpen,
    setIsMobileFilterOpen,
    viewMode,
    setViewMode,
    sortBy,
    setSortBy,
    isLoading,
    sortedProducts,
    currentCategory,
  };
}
