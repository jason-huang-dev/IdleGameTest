import * as PIXI from "pixi.js";
import type { Renderer } from "pixi.js";

export const PAPER_PAGE_SPRITESHEET = "/ui_sprites.png";

export type PaperPageOptions = {
  gutter?: {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
  };
};

export type PaperPageResult = {
  container: PIXI.Container;
  content: PIXI.Container;
  contentRect: { x: number; y: number; width: number; height: number };
};

const FILL_TILE = { x: 0, y: 0, width: 64, height: 64 };
const FRAME_TILE_X = 0;
const FRAME_TILE_Y = 192;
const CORNER_DRAW = 32;
const FRAME_BORDER = 32;
const INNER_PADDING = 16;
const EDGE_TOP_HEIGHT = 32;
const EDGE_SIDE_WIDTH = 32;
const EDGE_TILE_WIDTH = 64;
const EDGE_TILE_HEIGHT = 32;

type PaperTextures = {
  fill: PIXI.Texture;
  edgeTop: PIXI.Texture;
  edgeBottom: PIXI.Texture;
  edgeLeft: PIXI.Texture;
  edgeRight: PIXI.Texture;
  corners: {
    tl: PIXI.Texture;
    tr: PIXI.Texture;
    bl: PIXI.Texture;
    br: PIXI.Texture;
  };
};

let cachedTextures: PaperTextures | null = null;
let cachedSource: PIXI.TextureSource | null = null;

function resolvePaperSource(): PIXI.TextureSource {
  if (cachedSource) {
    return cachedSource;
  }

  const atlasTexture = PIXI.Assets.get<PIXI.Texture>(PAPER_PAGE_SPRITESHEET);
  if (atlasTexture?.source) {
    atlasTexture.source.style.scaleMode = PIXI.SCALE_MODES.NEAREST;
    (atlasTexture.source.style as any).addressMode = "clamp-to-edge";
    cachedSource = atlasTexture.source;
    return cachedSource;
  }

  throw new Error(`Paper spritesheet ${PAPER_PAGE_SPRITESHEET} has not finished loading.`);
}

function makeTexture(x: number, y: number, width: number, height: number): PIXI.Texture {
  const source = resolvePaperSource();
  return new PIXI.Texture({
    source,
    frame: new PIXI.Rectangle(
      Math.round(x),
      Math.round(y),
      Math.max(1, Math.round(width)),
      Math.max(1, Math.round(height)),
    ),
  });
}

function generateTileTexture(
  renderer: Renderer,
  width: number,
  height: number,
  build: (container: PIXI.Container) => void,
): PIXI.Texture {
  const container = new PIXI.Container();
  build(container);
  const texture = renderer.generateTexture({
    target: container,
    frame: new PIXI.Rectangle(0, 0, width, height),
    resolution: 1,
  });
  texture.source.style.scaleMode = PIXI.SCALE_MODES.NEAREST;
  (texture.source.style as any).addressMode = "repeat";
  container.destroy({ children: true });
  return texture;
}

function buildEdgeTextures(
  renderer: Renderer,
): Pick<PaperTextures, "edgeTop" | "edgeBottom" | "edgeLeft" | "edgeRight"> {
  const topMidFull = makeTexture(FRAME_TILE_X + 20, FRAME_TILE_Y, 24, EDGE_TOP_HEIGHT);
  const topMidShort = makeTexture(FRAME_TILE_X + 20, FRAME_TILE_Y, 16, EDGE_TOP_HEIGHT);
  const bottomMidFull = makeTexture(FRAME_TILE_X + 20, FRAME_TILE_Y + EDGE_TOP_HEIGHT, 24, EDGE_TOP_HEIGHT);
  const bottomMidShort = makeTexture(
    FRAME_TILE_X + 20,
    FRAME_TILE_Y + EDGE_TOP_HEIGHT,
    16,
    EDGE_TOP_HEIGHT,
  );

  const edgeTop = generateTileTexture(renderer, EDGE_TILE_WIDTH, EDGE_TILE_HEIGHT, (container) => {
    const segA = new PIXI.Sprite(topMidFull);
    const segB = new PIXI.Sprite(topMidFull);
    const segC = new PIXI.Sprite(topMidShort);
    segA.position.set(0, 0);
    segB.position.set(24, 0);
    segC.position.set(48, 0);
    container.addChild(segA, segB, segC);
  });

  const edgeBottom = generateTileTexture(renderer, EDGE_TILE_WIDTH, EDGE_TILE_HEIGHT, (container) => {
    const segA = new PIXI.Sprite(bottomMidFull);
    const segB = new PIXI.Sprite(bottomMidFull);
    const segC = new PIXI.Sprite(bottomMidShort);
    segA.position.set(0, 0);
    segB.position.set(24, 0);
    segC.position.set(48, 0);
    container.addChild(segA, segB, segC);
  });

  const leftMid = makeTexture(FRAME_TILE_X, FRAME_TILE_Y + 20, EDGE_SIDE_WIDTH, 24);
  const rightMid = makeTexture(FRAME_TILE_X + 32, FRAME_TILE_Y + 20, EDGE_SIDE_WIDTH, 24);

  const edgeLeft = generateTileTexture(renderer, EDGE_SIDE_WIDTH, 24, (container) => {
    container.addChild(new PIXI.Sprite(leftMid));
  });

  const edgeRight = generateTileTexture(renderer, EDGE_SIDE_WIDTH, 24, (container) => {
    container.addChild(new PIXI.Sprite(rightMid));
  });

  return { edgeTop, edgeBottom, edgeLeft, edgeRight };
}

function getTextures(renderer: Renderer): PaperTextures {
  if (cachedTextures) {
    return cachedTextures;
  }

  const fill = makeTexture(FILL_TILE.x, FILL_TILE.y, FILL_TILE.width, FILL_TILE.height);

  const corners = {
    tl: makeTexture(FRAME_TILE_X, FRAME_TILE_Y, CORNER_DRAW, CORNER_DRAW),
    tr: makeTexture(FRAME_TILE_X + CORNER_DRAW, FRAME_TILE_Y, CORNER_DRAW, CORNER_DRAW),
    bl: makeTexture(FRAME_TILE_X, FRAME_TILE_Y + CORNER_DRAW, CORNER_DRAW, CORNER_DRAW),
    br: makeTexture(FRAME_TILE_X + CORNER_DRAW, FRAME_TILE_Y + CORNER_DRAW, CORNER_DRAW, CORNER_DRAW),
  };

  const edges = buildEdgeTextures(renderer);

  cachedTextures = {
    fill,
    ...edges,
    corners,
  };

  return cachedTextures;
}

export function createPaperPage(
  renderer: Renderer,
  width: number,
  height: number,
  options: PaperPageOptions = {},
): PaperPageResult {
  const textures = getTextures(renderer);
  const container = new PIXI.Container();
  container.eventMode = "none";

  const innerWidth = Math.max(1, width - FRAME_BORDER * 2);
  const innerHeight = Math.max(1, height - FRAME_BORDER * 2);

  const fill = new PIXI.TilingSprite({
    texture: textures.fill,
    width: innerWidth,
    height: innerHeight,
  });
  fill.position.set(FRAME_BORDER, FRAME_BORDER);
  container.addChild(fill);

  const topEdge = new PIXI.TilingSprite({
    texture: textures.edgeTop,
    width: Math.max(1, width - FRAME_BORDER * 2),
    height: EDGE_TOP_HEIGHT,
  });
  topEdge.position.set(FRAME_BORDER, 0);
  container.addChild(topEdge);

  const bottomEdge = new PIXI.TilingSprite({
    texture: textures.edgeBottom,
    width: Math.max(1, width - FRAME_BORDER * 2),
    height: EDGE_TOP_HEIGHT,
  });
  bottomEdge.position.set(FRAME_BORDER, height - EDGE_TOP_HEIGHT);
  container.addChild(bottomEdge);

  const leftEdge = new PIXI.TilingSprite({
    texture: textures.edgeLeft,
    width: EDGE_SIDE_WIDTH,
    height: Math.max(1, height - FRAME_BORDER * 2),
  });
  leftEdge.position.set(0, FRAME_BORDER);
  container.addChild(leftEdge);

  const rightEdge = new PIXI.TilingSprite({
    texture: textures.edgeRight,
    width: EDGE_SIDE_WIDTH,
    height: Math.max(1, height - FRAME_BORDER * 2),
  });
  rightEdge.position.set(width - EDGE_SIDE_WIDTH, FRAME_BORDER);
  container.addChild(rightEdge);

  const addCorner = (texture: PIXI.Texture, x: number, y: number) => {
    const corner = new PIXI.Sprite(texture);
    corner.position.set(x, y);
    corner.width = CORNER_DRAW;
    corner.height = CORNER_DRAW;
    container.addChild(corner);
  };

  addCorner(textures.corners.tl, 0, 0);
  addCorner(textures.corners.tr, width - CORNER_DRAW, 0);
  addCorner(textures.corners.bl, 0, height - CORNER_DRAW);
  addCorner(textures.corners.br, width - CORNER_DRAW, height - CORNER_DRAW);

  const gutter = options.gutter ?? {};
  const contentInset = FRAME_BORDER + INNER_PADDING;
  const baseWidth = Math.max(0, width - contentInset * 2);
  const baseHeight = Math.max(0, height - contentInset * 2);

  const contentRect = {
    x: contentInset + (gutter.left ?? 0),
    y: contentInset + (gutter.top ?? 0),
    width: Math.max(0, baseWidth - (gutter.left ?? 0) - (gutter.right ?? 0)),
    height: Math.max(0, baseHeight - (gutter.top ?? 0) - (gutter.bottom ?? 0)),
  };

  const mask = new PIXI.Graphics();
  if (contentRect.width > 0 && contentRect.height > 0) {
    mask.rect(contentRect.x, contentRect.y, contentRect.width, contentRect.height);
    mask.fill({ color: 0xffffff, alpha: 1 });
  }
  mask.visible = false;
  mask.renderable = false;
  container.addChild(mask);

  const content = new PIXI.Container();
  content.position.set(contentRect.x, contentRect.y);
  content.mask = mask;
  container.addChild(content);

  return { container, content, contentRect };
}

export function createPaperSpreadExample(renderer: Renderer, width: number, height: number) {
  const root = new PIXI.Container();
  const desiredSpine = Math.min(40, Math.max(24, Math.round(width * 0.03)));
  const pageWidth = Math.max(64, (width - desiredSpine) / 2);

  const leftPage = createPaperPage(renderer, pageWidth, height, { gutter: { right: 12 } });
  const rightPage = createPaperPage(renderer, pageWidth, height, { gutter: { left: 12 } });

  leftPage.container.position.set(0, 0);
  rightPage.container.position.set(pageWidth + desiredSpine, 0);

  const spine = new PIXI.Graphics();
  spine.rect(pageWidth, 0, desiredSpine, height);
  spine.fill({ color: 0x2a150c, alpha: 0.95 });
  spine.stroke({ color: 0x0b0502, alpha: 0.4, width: 2 });

  const leftTitle = new PIXI.Text({
    text: "TABLE OF CONTENTS",
    style: { fill: 0x6b3b1a, fontSize: 20, letterSpacing: 2 },
  });
  leftPage.content.addChild(leftTitle);

  const rightTitle = new PIXI.Text({
    text: "ARCANE DETAILS",
    style: { fill: 0x2b1a14, fontSize: 24, fontWeight: "bold" },
  });
  rightPage.content.addChild(rightTitle);

  root.addChild(leftPage.container, spine, rightPage.container);

  return {
    root,
    leftPage,
    rightPage,
    spineWidth: desiredSpine,
  };
}
