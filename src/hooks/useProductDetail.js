// client/src/hooks/useProductDetail.jsx
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProductDetailsApi, getProductsApi } from "../apis/product.api"; // 🛠️ Import thêm getProductsApi

export function useProductDetail() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("id");

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]); // 🛠️ State chứa sản phẩm liên quan
  const [isLoading, setIsLoading] = useState(!!productId);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState("description");

  useEffect(() => {
    if (!productId) return;

    const fetchProductData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Gọi song song 2 API cho tốc độ load nhanh nhất
        const [detailData, allProducts] = await Promise.all([
          getProductDetailsApi(productId),
          getProductsApi(),
        ]);

        // 1. Format Sản phẩm chính
        const formattedProduct = {
          ...detailData,
          id: detailData._id,
          images: detailData.images
            ?.sort((a, b) => a.display_order - b.display_order)
            .map((img) => img.image_url) || ["/images/placeholder.jpg"],
          sizes: detailData.sizes?.map((size) => size.name) || [],
          inStock: detailData.stock_quantity > 0,
          sku: `SKU-${detailData._id.substring(18, 24).toUpperCase()}`,
          rating: 4.8,
          reviewCount: 156,
          originalPrice: detailData.price * 1.2,
        };
        setProduct(formattedProduct);

        // 2. Logic Lọc Sản phẩm liên quan
        const currentCategoryId = detailData.category?._id;

        // - Lấy những sản phẩm cùng danh mục (trừ sản phẩm hiện tại đang xem)
        let related = allProducts.filter(
          (p) => p.category?._id === currentCategoryId && p._id !== productId,
        );

        // - Nếu không đủ 4 sản phẩm, lấy thêm các sản phẩm mới nhất bù vào
        if (related.length < 4) {
          const needed = 4 - related.length;
          const relatedIds = related.map((p) => p._id);

          const newestProducts = allProducts
            .filter((p) => p._id !== productId && !relatedIds.includes(p._id))
            // Sort theo thời gian tạo mới nhất (hoặc _id nếu không có created_at)
            .sort((a, b) => (b.created_at || 0) - (a.created_at || 0))
            .slice(0, needed);

          related = [...related, ...newestProducts];
        } else {
          related = related.slice(0, 4);
        }

        // 3. Format mảng Sản phẩm liên quan để truyền vừa vặn vào <ProductCard />
        const formattedRelated = related.map((item) => {
          const thumbnailObj =
            item.images?.find((img) => img.is_thumbnail) || item.images?.[0];
          return {
            id: item._id,
            name: item.name,
            price: item.price,
            originalPrice: item.price * 1.2,
            rating: 5,
            reviewCount: 0,
            image: thumbnailObj
              ? thumbnailObj.image_url
              : "/images/placeholder.jpg",
            isNew: true,
            colors: item.colors || [],
            sizes: item.sizes?.map((size) => size.name) || [],
          };
        });

        setRelatedProducts(formattedRelated);
      } catch (err) {
        console.error(err);
        setError("Sản phẩm không tồn tại hoặc đã bị xóa.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductData();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [productId]);

  return {
    productId,
    product,
    relatedProducts,
    isLoading,
    error,
    tabValue,
    setTabValue,
  };
}
