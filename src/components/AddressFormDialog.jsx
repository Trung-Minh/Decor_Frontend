import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  TextField,
  Button,
  Autocomplete,
} from "@mui/material";
import { useAddressData } from "../hooks/useAddressData";

export default function AddressFormDialog({
  open,
  onClose,
  editingAddressId,
  receiverName,
  setReceiverName,
  receiverPhone,
  setReceiverPhone,
  selectedProvince,
  setSelectedProvince,
  selectedDistrict,
  setSelectedDistrict, // 🛠️ THÊM STATE QUẬN/HUYỆN
  selectedWard,
  setSelectedWard,
  streetDetail,
  setStreetDetail,
  onSave,
}) {
  const { provinces, districts, wards } = useAddressData(
    selectedProvince,
    selectedDistrict,
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle fontWeight="bold">
        {editingAddressId ? "Chỉnh sửa địa chỉ" : "Thêm địa chỉ mới"}
      </DialogTitle>
      <DialogContent dividers>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
            gap: 2,
            mt: 1,
          }}
        >
          <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 1" } }}>
            <TextField
              fullWidth
              label="Tên người nhận"
              size="small"
              required
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
            />
          </Box>
          <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 1" } }}>
            <TextField
              fullWidth
              label="Số điện thoại"
              size="small"
              required
              value={receiverPhone}
              onChange={(e) => setReceiverPhone(e.target.value)}
            />
          </Box>

          <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 1" } }}>
            <Autocomplete
              fullWidth
              size="small"
              options={provinces}
              getOptionLabel={(option) => option.name}
              value={provinces.find((p) => p.code === selectedProvince) || null}
              onChange={(event, newValue) => {
                setSelectedProvince(newValue ? newValue.code : "");
                setSelectedDistrict(""); // Reset Quận khi đổi Tỉnh
                setSelectedWard(""); // Reset Xã khi đổi Tỉnh
              }}
              isOptionEqualToValue={(option, value) =>
                option.code === value.code
              }
              renderInput={(params) => (
                <TextField {...params} label="Tỉnh/Thành phố" required />
              )}
            />
          </Box>

          <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 1" } }}>
            <Autocomplete
              fullWidth
              size="small"
              options={districts}
              getOptionLabel={(option) => option.name}
              value={districts.find((d) => d.code === selectedDistrict) || null}
              onChange={(event, newValue) => {
                setSelectedDistrict(newValue ? newValue.code : "");
                setSelectedWard(""); // Reset Xã khi đổi Quận
              }}
              disabled={!selectedProvince}
              isOptionEqualToValue={(option, value) =>
                option.code === value.code
              }
              renderInput={(params) => (
                <TextField {...params} label="Quận/Huyện" required />
              )}
            />
          </Box>

          <Box sx={{ gridColumn: { xs: "1 / -1", sm: "span 1" } }}>
            <Autocomplete
              fullWidth
              size="small"
              options={wards}
              getOptionLabel={(option) => option.name}
              value={wards.find((w) => w.code === selectedWard) || null}
              onChange={(event, newValue) =>
                setSelectedWard(newValue ? newValue.code : "")
              }
              disabled={!selectedDistrict}
              isOptionEqualToValue={(option, value) =>
                option.code === value.code
              }
              renderInput={(params) => (
                <TextField {...params} label="Phường/Xã" required />
              )}
            />
          </Box>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <TextField
              fullWidth
              label="Địa chỉ cụ thể (Số nhà, Tên đường...)"
              size="small"
              required
              value={streetDetail}
              onChange={(e) => setStreetDetail(e.target.value)}
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Hủy bỏ
        </Button>
        <Button onClick={onSave} variant="contained" disableElevation>
          Lưu địa chỉ
        </Button>
      </DialogActions>
    </Dialog>
  );
}
