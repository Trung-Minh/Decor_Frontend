// client/src/utils/brandIconHelper.js
import {
  Award,
  ShoppingBag,
  Leaf,
  Lightbulb,
  Sparkles,
  Palette,
  Coffee,
  Sofa,
} from "lucide-react";

/**
 * Hàm lấy icon động dựa trên tên thương hiệu (Chuẩn tiếng Anh/Quốc tế)
 * @param {string} brandName - Tên thương hiệu
 */
export const getDynamicBrandIcon = (brandName) => {
  if (!brandName) return Award;

  const name = brandName.toLowerCase();

  if (
    name.includes("ashley") ||
    name.includes("west elm") ||
    name.includes("furniture")
  ) {
    return Sofa;
  }

  if (
    name.includes("muji") ||
    name.includes("nature") ||
    name.includes("eco")
  ) {
    return Leaf;
  }

  if (
    name.includes("pottery") ||
    name.includes("ceramic") ||
    name.includes("cup")
  ) {
    return Coffee;
  }

  if (
    name.includes("lighting") ||
    name.includes("lumen") ||
    name.includes("philips")
  ) {
    return Lightbulb;
  }

  if (name.includes("zara") || name.includes("h&m") || name.includes("urban")) {
    return Sparkles;
  }

  if (name.includes("ikea") || name.includes("jysk") || name.includes("home")) {
    return ShoppingBag;
  }

  if (
    name.includes("studio") ||
    name.includes("design") ||
    name.includes("art")
  ) {
    return Palette;
  }

  return Award;
};
