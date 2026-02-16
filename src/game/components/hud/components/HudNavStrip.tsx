import { Box, Button, Tooltip } from "@mui/material";
import { useId } from "react";
import { ICON_BUTTONS } from "../mvc/hud.config";
import type { ModalKey } from "../types";
import {
  getNavButtonSx,
  navIconSx,
  navStripContainerSx,
  navStripInnerSx,
} from "./HudNavStrip.styles";

type HudNavStripProps = {
  activeModal: ModalKey;
  onSelect: (key: ModalKey) => void;
};

export function HudNavStrip({ activeModal, onSelect }: HudNavStripProps) {
  const idBase = useId().replace(/:/g, "-");

  return (
    <Box sx={navStripContainerSx}>
      <Box role="tablist" aria-label="Wizard navigation" sx={navStripInnerSx}>
        {ICON_BUTTONS.map((btn) => {
          const isActive = activeModal === btn.key;
          const buttonId = `${idBase}-${btn.key}`;
          return (
            <Tooltip key={btn.key} title={btn.label} placement="bottom" enterDelay={150} arrow>
              <Button
                id={buttonId}
                role="tab"
                aria-label={btn.label}
                aria-selected={isActive}
                aria-controls={`${buttonId}-panel`}
                data-modal-toggle="true"
                disableRipple
                onClick={() => onSelect(isActive ? null : btn.key)}
                sx={getNavButtonSx(isActive)}
              >
                <Box component="img" src={btn.icon} alt={btn.label} sx={navIconSx} />
              </Button>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
}
