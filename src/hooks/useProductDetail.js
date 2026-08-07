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
          originalPrice: detailData.originalPrice,
          discountRate: detailData.discountRate,
          brand: detailData.brand,
          stock_quantity: detailData.stock_quantity,
        };
        setProduct(formattedProduct);

        const currentCategoryId =
          detailData.category?._id ||
          detailData.category?.id ||
          (typeof detailData.category === "string"
            ? detailData.category
            : null);

        if (currentCategoryId) {
          // 🛠️ ĐÃ FIX: Gửi đúng key 'category_id' mà Backend yêu cầu và giới hạn đúng 4 sản phẩm
          const relatedRes = await getProductsApi({
            category_id: currentCategoryId,
            exclude: productId,
            limit: 4,
          });

          const rawList = Array.isArray(relatedRes)
            ? relatedRes
            : relatedRes?.products || [];

          const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;
          const now = new Date();

          // Không cần filter vòng vo nữa, Backend đã lấy chuẩn chỉnh rồi
          const formattedRelated = rawList.map((item) => {
            const thumbnailObj =
              item.images?.find((img) => img.is_thumbnail) || item.images?.[0];
            return {
              id: item._id || item.id,
              name: item.name,
              price: item.price,
              originalPrice: item.originalPrice,
              discountRate: item.discountRate,
              rating: item.rating || 5,
              reviewCount: item.reviewCount || 0,
              image: thumbnailObj
                ? thumbnailObj.image_url
                : "/images/placeholder.jpg",
              isNew:
                now -
                  new Date(item.created_at || item.createdAt || 0).getTime() <
                SEVEN_DAYS_IN_MS,
              colors: item.colors || [],
              sizes: item.sizes?.map((size) => size.name || size) || [],
              inStock: item.stock_quantity > 0,
            };
          });

          setRelatedProducts(formattedRelated);
        } else {
          setRelatedProducts([]);
        }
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
