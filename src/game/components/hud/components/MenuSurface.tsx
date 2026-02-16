import { Box } from "@mui/material";
import * as PIXI from "pixi.js";
import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { ModalKey } from "../types";
import type { SkillKey } from "../../../wizardIdle/skills";
import type { SkillProgress } from "../../../wizardIdle/skills";
import type { QuestKey, QuestState } from "../panels/quests.config";
import {
  SkillsDetailsPage,
  SkillsTableOfContentsPage,
  createSkillsMenuViewModel,
} from "../panels/SkillsMenu";
import { QuestsMenu } from "../panels/QuestsMenu";
import { UpgradesMenu } from "../panels/UpgradesMenu";
import { MagicMenu } from "../panels/MagicMenu";
import {
  getBookContentGridSx,
  bookInnerSx,
  bookShellSx,
  menuSurfaceInnerSx,
  menuSurfaceWrapperSx,
  pageColumnLeftSx,
  pageColumnRightSx,
  paperLayerSx,
  spineContentColumnSx,
} from "./MenuSurface.styles";
import { PAPER_PAGE_SPRITESHEET, createPaperPage } from "../../../../ui/PaperPage";

export type MenuSurfaceProps = {
  activeModal: ModalKey;
  modalRef: RefObject<HTMLDivElement | null>;
  highestTier: number;
  skills: Record<SkillKey, SkillProgress>;
  activeSkillKey: SkillKey;
  onSelectSkill: (key: SkillKey) => void;
  onLevelSkill: (key: SkillKey) => void;
  selectedQuestKey: QuestKey;
  onSelectQuest: (key: QuestKey) => void;
  currentGold: number;
  questState: QuestState;
  activeQuestKey: QuestKey | null;
  onActivateQuest: (key: QuestKey) => void;
};

export function MenuSurface({
  activeModal,
  modalRef,
  highestTier,
  skills,
  activeSkillKey,
  onSelectSkill,
  onLevelSkill,
  selectedQuestKey,
  onSelectQuest,
  currentGold,
  questState,
  activeQuestKey,
  onActivateQuest,
}: MenuSurfaceProps) {
  if (!activeModal) return null;

  let leftContent: React.ReactNode = null;
  let rightContent: React.ReactNode = null;

  if (activeModal === "skills") {
    const viewModel = createSkillsMenuViewModel(skills, activeSkillKey);
    leftContent = <SkillsTableOfContentsPage viewModel={viewModel} onSelectSkill={onSelectSkill} />;
    rightContent = <SkillsDetailsPage viewModel={viewModel} onLevelUp={onLevelSkill} />;
  } else if (activeModal === "quests") {
    leftContent = (
      <QuestsMenu
        selectedQuestKey={selectedQuestKey}
        onSelectQuest={onSelectQuest}
        currentTier={highestTier}
        currentGold={currentGold}
        skills={skills}
        questState={questState}
        onActivateQuest={onActivateQuest}
        activeQuestKey={activeQuestKey}
      />
    );
  } else if (activeModal === "upgrades") {
    leftContent = <UpgradesMenu />;
  } else if (activeModal === "magic") {
    leftContent = <MagicMenu />;
  }

  const renderRightPage = Boolean(rightContent);
  const gridHasRightColumn = renderRightPage;

  const placeholder = <Box sx={{ minHeight: { xs: 300, md: 420 } }} />;
  const visibleLeft = leftContent ?? placeholder;
  const visibleRight = renderRightPage ? rightContent ?? placeholder : null;

  return (
    <Box sx={menuSurfaceWrapperSx}>
      <Box sx={bookShellSx}>
        <Box sx={bookInnerSx}>
          <Box ref={modalRef} sx={menuSurfaceInnerSx}>
            <PaperPagesLayer hasRightPage={renderRightPage} />
            <Box sx={getBookContentGridSx(gridHasRightColumn)}>
              <Box sx={pageColumnLeftSx}>{visibleLeft}</Box>
              {gridHasRightColumn && <Box sx={spineContentColumnSx} aria-hidden />}
              {gridHasRightColumn && <Box sx={pageColumnRightSx}>{visibleRight}</Box>}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

type PaperPagesLayerProps = {
  hasRightPage: boolean;
};

function PaperPagesLayer({ hasRightPage }: PaperPagesLayerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const rootRef = useRef<PIXI.Container | null>(null);
  const hasRightRef = useRef(hasRightPage);

  const renderPages = useCallback(() => {
    const host = hostRef.current;
    const app = appRef.current;
    const root = rootRef.current;
    if (!host || !app || !root) return;
    const renderer = app.renderer;
    if (!renderer) return;
    const rect = host.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    if (!width || !height) return;

    app.renderer.resize(width, height);
    const removed = root.removeChildren();
    removed.forEach((child) => child.destroy({ children: true }));

    const doublePage = hasRightRef.current;
    const spineWidth = doublePage ? 34 : 0;
    const pageWidth = doublePage ? Math.max(64, Math.round((width - spineWidth) / 2)) : width;
    const pageHeight = height;

    const leftPage = createPaperPage(renderer, pageWidth, pageHeight, {
      gutter: doublePage ? { right: 12 } : undefined,
    });
    root.addChild(leftPage.container);

    if (doublePage) {
      const rightPage = createPaperPage(renderer, pageWidth, pageHeight, {
        gutter: { left: 12 },
      });
      rightPage.container.position.set(pageWidth + spineWidth, 0);
      root.addChild(rightPage.container);

      const spine = new PIXI.Graphics();
      spine.roundRect(pageWidth, 0, spineWidth, pageHeight, 6);
      spine.fill({ color: 0x2a150c, alpha: 0.95 });
      spine.stroke({ color: 0x0b0502, alpha: 0.35, width: 2 });
      root.addChild(spine);
    }
  }, []);

  useEffect(() => {
    hasRightRef.current = hasRightPage;
    renderPages();
  }, [hasRightPage, renderPages]);

  useEffect(() => {
    let destroyed = false;
    let resizeObserver: ResizeObserver | null = null;

    const init = async () => {
      if (!hostRef.current) return;
      const app = new PIXI.Application();
      await app.init({
        backgroundAlpha: 0,
        antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true,
      });
      if (!PIXI.Assets.cache.has(PAPER_PAGE_SPRITESHEET)) {
        PIXI.Assets.add({
          alias: PAPER_PAGE_SPRITESHEET,
          src: PAPER_PAGE_SPRITESHEET,
        });
      }
      await PIXI.Assets.load(PAPER_PAGE_SPRITESHEET);
      if (!hostRef.current || destroyed) {
        app.destroy(true, { children: true });
        return;
      }
      hostRef.current.appendChild(app.canvas);
      const root = new PIXI.Container();
      app.stage.addChild(root);
      appRef.current = app;
      rootRef.current = root;

      resizeObserver = new ResizeObserver(() => renderPages());
      resizeObserver.observe(hostRef.current);
      renderPages();
    };

    init();

    return () => {
      destroyed = true;
      resizeObserver?.disconnect();
      resizeObserver = null;
      const app = appRef.current;
      if (app) {
        app.destroy(true, { children: true, texture: false, textureSource: false });
      }
      appRef.current = null;
      rootRef.current = null;
    };
  }, [renderPages]);

  return <Box ref={hostRef} sx={paperLayerSx} />;
}
