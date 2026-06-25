import { Box } from "@mui/material";
import { HeroSection } from "../components/HeroSection";
import { CategoriesSection } from "../components/CategoriesSection";
import { ProductsSection } from "../components/ProductsSection";

export default function Home() {
  return (
    <Box>
      <HeroSection />

      <CategoriesSection />

      <ProductsSection />
    </Box>
  );
}
