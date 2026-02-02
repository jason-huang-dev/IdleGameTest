import { Box } from "@mui/material";
import type { ReactNode } from "react";
import { enchantedShellSx } from "./EnchantedShell.styles";

export type EnchantedShellProps = {
  children: ReactNode;
};

export function EnchantedShell({ children }: EnchantedShellProps) {
  return <Box sx={enchantedShellSx}>{children}</Box>;
}
