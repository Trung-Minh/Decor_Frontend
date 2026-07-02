// client/src/components/ProductToolbar.jsx
import {
  Box,
  Button,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import { FilterList, GridView, ViewList } from "@mui/icons-material";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export function ProductToolbar({
  setIsMobileFilterOpen,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: 2,
        justifyContent: "space-between",
        alignItems: "center",
        mb: 4,
        pb: 4,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Button
        variant="outlined"
        startIcon={<FilterList />}
        onClick={() => setIsMobileFilterOpen(true)}
        sx={{ display: { xs: "flex", lg: "none" }, textTransform: "none" }}
      >
        Filters
      </Button>

      <Box sx={{ display: "flex", gap: 2, alignItems: "center", ml: "auto" }}>
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          size="small"
          sx={{ minWidth: { xs: 120, sm: 160 } }}
        >
          {sortOptions.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>

        <ToggleButtonGroup
          value={viewMode}
          exclusive
          size="small"
          onChange={(e, newMode) => {
            if (newMode) setViewMode(newMode);
          }}
        >
          <ToggleButton value="grid">
            <GridView fontSize="small" />
          </ToggleButton>
          <ToggleButton value="list">
            <ViewList fontSize="small" />
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
}
