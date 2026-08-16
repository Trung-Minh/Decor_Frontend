import { Box } from "@mui/material";

import { HeroSection } from "../components/home/HeroSection";
import { BrandsSection } from "../components/home/BrandsSection";
import { ProductsSection } from "../components/home/ProductsSection";
import { CategoriesSection } from "../components/home/CategoriesSection";

export default function Home() {
  return (
    <Box>
      <HeroSection />

      <CategoriesSection />

      <BrandsSection />

      <ProductsSection />
    </Box>
  );
}
