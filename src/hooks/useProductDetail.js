// client/src/hooks/useProductDetail.jsx
import { useSearchParams } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

import { getProductReviewsApi } from "../apis/review.api";
import { getProductDetailsApi, getProductsApi } from "../apis/product.api";

export function useProductDetail() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("id");

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(!!productId);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState("description");

  const [reviewsData, setReviewsData] = useState({
    reviews: [],
    stats: { average: 0, total: 0 },
  });

  const fetchReviewsOnly = useCallback(async () => {
    if (!productId) return;
    try {
      const data = await getProductReviewsApi(productId);
      setReviewsData(data || { reviews: [], stats: { average: 0, total: 0 } });
    } catch (err) {
      console.error(err);
    }
  }, [productId]);

  useEffect(() => {
    if (!productId) return;

    const fetchProductData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // GỌI 2 API ĐỒNG THỜI: Chi tiết sản phẩm + Review
        const [detailData, reviewsRes] = await Promise.all([
          getProductDetailsApi(productId),
          getProductReviewsApi(productId).catch(() => ({
            stats: { average: 0, total: 0 },
            reviews: [],
          })),
        ]);

        setReviewsData(reviewsRes);

        const formattedProduct = {
          ...detailData,
          id: detailData._id,
          images: detailData.images
            ?.sort((a, b) => a.display_order - b.display_order)
            .map((img) => img.image_url) || ["/images/placeholder.jpg"],
          sizes: detailData.sizes?.map((size) => size.name) || [],
          inStock: detailData.stock_quantity > 0,
          sku: `SKU-${detailData._id.substring(18, 24).toUpperCase()}`,
          rating: reviewsRes.stats?.average || 0,
          reviewCount: reviewsRes.stats?.total || 0,
          originalPrice: detailData.price * 1.2,
        };
        setProduct(formattedProduct);

        // Lấy danh sách sản phẩm liên quan dựa trên category_id
        const relatedRes = await getProductsApi({
          category: detailData.category?._id,
          exclude: productId,
          limit: 4,
        });

        const formattedRelated = relatedRes.map((item) => {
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
    reviewsData,
    fetchReviewsOnly,
  };
}
