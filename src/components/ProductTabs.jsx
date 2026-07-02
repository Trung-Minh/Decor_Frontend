// client/src/components/ProductTabs.jsx
import { Box, Tabs, Tab, Paper, Typography } from "@mui/material";
import { ProductReviews } from "./ProductReviews";

export function ProductTabs({ product, tabValue, setTabValue }) {
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            "& .MuiTab-root": {
              fontSize: "1rem",
              textTransform: "none",
              fontWeight: "bold",
            },
          }}
        >
          <Tab label="Description" value="description" />
          <Tab label={`Reviews (${product.reviewCount})`} value="reviews" />
          <Tab label="Shipping & Returns" value="shipping" />
        </Tabs>
      </Box>

      {tabValue === "description" && (
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Product Description
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph="true">
            {product.description}
          </Typography>
        </Paper>
      )}

      {tabValue === "reviews" && <ProductReviews product={product} />}

      {tabValue === "shipping" && (
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
            Shipping & Returns
          </Typography>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            Shipping Information
          </Typography>
          <Box
            component="ul"
            sx={{ color: "text.secondary", pl: 3, mb: 4, "& li": { mb: 1 } }}
          >
            <li>Free standard shipping on orders over $50</li>
            <li>Standard shipping (5-7 business days): $7.99</li>
            <li>Express shipping (2-3 business days): $14.99</li>
          </Box>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            Return Policy
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph="true">
            We offer a 30-day return policy for all unused items in their
            original packaging.
          </Typography>
        </Paper>
      )}
    </>
  );
}
