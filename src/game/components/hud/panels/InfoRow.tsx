import { Box, Typography } from "@mui/material";

type InfoRowProps = {
  label: string;
  value: string;
  iconSrc?: string;
};

export function InfoRow({ label, value, iconSrc }: InfoRowProps) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.8)", alignItems: "center", gap: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {iconSrc && <Box component="img" src={iconSrc} alt={label} sx={{ width: 20, height: 20, objectFit: "contain" }} />}
        <Typography sx={{ fontWeight: 600 }}>{label}</Typography>
      </Box>
      <Typography>{value}</Typography>
    </Box>
  );
}
