// client/src/utils/iconHelper.js
import {
  Grid,
  Clock,
  Flower2,
  Lightbulb,
  Flame,
  Palette,
  Frame,
  Image as ImageIcon,
  Box as BoxIcon,
  Laptop,
  Utensils,
  Smartphone,
  Coffee,
  Sparkles,
} from "lucide-react";

export const getDynamicIcon = (categoryName) => {
  if (!categoryName) return Grid;

  const name = categoryName.toLowerCase();

  if (name.includes("đồng hồ")) return Clock;

  if (name.includes("hoa") || name.includes("cây") || name.includes("lá"))
    return Flower2;

  if (name.includes("đèn") || name.includes("chiếu sáng")) return Lightbulb;

  if (
    name.includes("nến") ||
    name.includes("tinh dầu") ||
    name.includes("thơm")
  )
    return Flame;

  if (
    name.includes("tượng") ||
    name.includes("điêu khắc") ||
    name.includes("gốm") ||
    name.includes("mỹ nghệ")
  )
    return Palette;

  if (name.includes("gương")) return Frame;

  if (name.includes("tranh") || name.includes("ảnh")) return ImageIcon;

  if (
    name.includes("hộp") ||
    name.includes("khay") ||
    name.includes("hũ") ||
    name.includes("giỏ") ||
    name.includes("lưu trữ")
  )
    return BoxIcon;

  if (
    name.includes("máy tính") ||
    name.includes("laptop") ||
    name.includes("bàn phím") ||
    name.includes("chuột") ||
    name.includes("desk")
  )
    return Laptop;

  if (
    name.includes("tô") ||
    name.includes("bát") ||
    name.includes("chén") ||
    name.includes("đĩa") ||
    name.includes("dĩa")
  )
    return Utensils;

  if (
    name.includes("giá đỡ") ||
    name.includes("kẹp") ||
    name.includes("điện thoại") ||
    name.includes("di động") ||
    name.includes("ipad") ||
    name.includes("tablet")
  )
    return Smartphone;

  if (
    name.includes("đế ly") ||
    name.includes("lót ly") ||
    name.includes("ly cốc") ||
    name.includes("cốc") ||
    name.includes("tách")
  )
    return Coffee;

  if (
    name.includes("trang trí") ||
    name.includes("decor") ||
    name.includes("phụ kiện")
  )
    return Sparkles;

  return Grid;
};
