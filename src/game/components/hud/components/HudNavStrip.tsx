import { Box, Button, Typography } from "@mui/material";
import { ICON_BUTTONS } from "../mvc/hud.config";
import type { ModalKey } from "../types";
import {
  getNavButtonSx,
  getNavIconSx,
  getNavLabelSx,
  navStripContainerSx,
  navStripFrameSx,
} from "./HudNavStrip.styles";

type HudNavStripProps = {
  activeModal: ModalKey;
  onSelect: (key: ModalKey) => void;
};

export function HudNavStrip({ activeModal, onSelect }: HudNavStripProps) {
  return (
    <Box sx={navStripContainerSx}>
      <Box sx={navStripFrameSx}>
        {ICON_BUTTONS.map((btn, index) => {
          const isActive = activeModal === btn.key;
          return (
            <Button
              key={btn.key}
              data-modal-toggle="true"
              onClick={() => onSelect(btn.key)}
              variant="text"
              disableRipple
              sx={getNavButtonSx(isActive, index < ICON_BUTTONS.length - 1)}
            >
              <Box component="img" src={btn.icon} alt={btn.label} sx={getNavIconSx(isActive)} />
              <Typography sx={getNavLabelSx(isActive)}>{btn.label}</Typography>
            </Button>
          );
        })}
      </Box>
    </Box>
  );
}
