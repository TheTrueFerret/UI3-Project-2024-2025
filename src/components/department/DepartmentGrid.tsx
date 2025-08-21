import { useRef, useState, useEffect } from "react";
import { DeskTile } from "./DeskTile";
import { EmptyGridTile } from "./EmptyGridTile";
import { Department } from "@/models/Department";
import { Desk } from "@/models/Desk";
import { UseMutateFunction } from "@tanstack/react-query";

interface DepartmentGridProps {
  department: Department;
  onSelectDesk: (desk: any) => void;
  editMode: boolean;
  desks: Desk[];
  updateDesk: UseMutateFunction<Desk[], Error, Desk, unknown>;
  deleteDesk: UseMutateFunction<Desk[], Error, string, unknown>;
  createDesk: UseMutateFunction<Desk[], Error, Desk, unknown>;
  selectedDesk: Desk | null;
}

type HoverPlacement = {
  column: number;
  row: number;
  width: number;
  height: number;
  deskId?: string | null;
} | null;

export function DepartmentGrid({
  department,
  onSelectDesk,
  editMode,
  desks,
  updateDesk,
  deleteDesk,
  createDesk,
  selectedDesk,
}: DepartmentGridProps) {
  if (!department.id) {
    return (
      <div className="text-center text-gray-500">No department selected</div>
    );
  }

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tileSize, setTileSize] = useState<number | null>(null);
  const [availableHeight, setAvailableHeight] = useState<number | null>(null);
  const [hoverPlacement, setHoverPlacement] = useState<HoverPlacement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !department) return;

    function recompute() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const availableW = el.clientWidth || Math.max(0, rect.width);
      // Give some bottom space for UI chrome (controls, safe area, etc.)
      const viewportH = window.innerHeight || 800;
      const bottomPadding = 330; // tweak if you have big headers/footers
      const availH = Math.max(
        120,
        Math.floor(viewportH - rect.top - bottomPadding),
      );

      // how big each tile could be purely by width/height
      const maxByWidth = Math.max(
        1,
        Math.floor(availableW / Math.max(1, department.width)),
      );
      const maxByHeight = Math.max(
        1,
        Math.floor(availH / Math.max(1, department.height)),
      );

      // detect mobile / small screens — bias tiles to be bigger on mobile
      const isMobile =
        window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
      const mobileMin = 48;
      const mobileMax = 96;
      const desktopMin = 20;
      const desktopMax = 140;

      const minTile = isMobile ? mobileMin : desktopMin;
      const maxTile = isMobile ? mobileMax : desktopMax;

      // final tile size is clamped between min/max and limited by available width/height
      const size = Math.max(1, Math.min(maxByWidth, maxByHeight, maxTile));

      const clamped = Math.max(minTile, Math.min(size, maxTile));

      setAvailableHeight(availH);
      setTileSize(clamped);
    }

    // ResizeObserver for container width/position changes
    const ro = new ResizeObserver(recompute);
    ro.observe(el);

    // also listen to window resize / orientation changes (affects viewport height)
    window.addEventListener("resize", recompute);
    window.addEventListener("orientationchange", recompute);

    // initial compute
    recompute();

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recompute);
      window.removeEventListener("orientationchange", recompute);
    };
  }, [department?.width, department?.height]);

  // Clear hover when pointer is released (helps when drag ends outside grid)
  useEffect(() => {
    function clearHover() {
      setHoverPlacement(null);
    }
    window.addEventListener("pointerup", clearHover);
    return () => window.removeEventListener("pointerup", clearHover);
  }, []);

  // helpers for validation
  function rectsOverlap(
    a: { x: number; y: number; w: number; h: number },
    b: {
      x: number;
      y: number;
      w: number;
      h: number;
    },
  ) {
    const aLeft = a.x;
    const aRight = a.x + a.w - 1;
    const aTop = a.y;
    const aBottom = a.y + a.h - 1;

    const bLeft = b.x;
    const bRight = b.x + b.w - 1;
    const bTop = b.y;
    const bBottom = b.y + b.h - 1;

    // no overlap if one is left/right/top/bottom of the other
    if (aRight < bLeft || bRight < aLeft) return false;
    if (aBottom < bTop || bBottom < aTop) return false;
    return true;
  }

  function isPlacementValid(
    column: number,
    row: number,
    width: number,
    height: number,
    movingDeskId?: string | null,
  ) {
    // bounds check
    if (column < 1 || row < 1) return false;
    if (column + width - 1 > department.width) return false;
    if (row + height - 1 > department.height) return false;

    // collision check with existing desks (skip the moving desk itself)
    for (const d of desks) {
      if (movingDeskId && d.id === movingDeskId) continue;
      if (
        rectsOverlap(
          { x: column, y: row, w: width, h: height },
          { x: d.x, y: d.y, w: d.width, h: d.height },
        )
      ) {
        return false;
      }
    }
    return true;
  }

  async function handleDropDesk(desk: Desk, column: number, row: number) {
    // validate before updating
    const valid = isPlacementValid(
      column,
      row,
      desk.width,
      desk.height,
      desk.id,
    );
    // clear hover state
    setHoverPlacement(null);

    if (!valid) {
      // invalid: do nothing (desk remains at original coordinates)
      // optionally you could re-send the original desk to updateDesk to force-state-correction,
      // but usually skipping update is enough to "move it back".
      return;
    }

    try {
      await updateDesk({
        ...desk,
        x: column,
        y: row,
      });
    } catch (err) {
      console.error("Failed to update desk", err);
    }
  }

  async function handleDropNewDesk(
    payload: {
      identification: string;
      width: number;
      height: number;
      column: number;
      row: number;
    },
    columnParam?: number,
    rowParam?: number,
  ) {
    const column = columnParam ?? payload.column;
    const row = rowParam ?? payload.row;
    if (!createDesk) {
      console.warn("createDesk not available from useDesks");
      return;
    }

    // validate
    const valid = isPlacementValid(
      column,
      row,
      payload.width ?? 1,
      payload.height ?? 1,
      null,
    );
    setHoverPlacement(null);
    if (!valid) {
      // invalid placement: do not create
      return;
    }

    try {
      await createDesk({
        id: Date.now().toString(),
        identification: payload.identification,
        x: column,
        y: row,
        width: payload.width ?? 1,
        height: payload.height ?? 1,
        departmentId: department.id,
        userId: null,
        isPermanent: false,
      });
    } catch (err) {
      console.error("Failed to create desk", err);
    }
  }

  const gridTiles = [];
  for (let x = 1; x <= department.width; x++) {
    for (let y = 1; y <= department.height; y++) {
      // compute highlight based on hoverPlacement
      const h = hoverPlacement;
      const isHighlighted =
        h !== null &&
        x >= h.column &&
        x < h.column + h.width &&
        y >= h.row &&
        y < h.row + h.height;
      const hoverIsValid =
        h === null ||
        isPlacementValid(h.column, h.row, h.width, h.height, h.deskId ?? null);

      gridTiles.push(
        <EmptyGridTile
          key={`${x}-${y}`}
          column={x}
          row={y}
          highlight={isHighlighted}
          highlightInvalid={!!(isHighlighted && !hoverIsValid)}
          onDropDesk={(desk) => handleDropDesk(desk, x, y)}
          onDropNewDesk={(template) =>
            handleDropNewDesk(
              {
                ...template,
                column: x,
                row: y,
                identification: template.identification || "default-id",
              },
              x,
              y,
            )
          }
          // notify DepartmentGrid about hovers over tiles so we can highlight full area
          onHoverPlacement={(
            item: any,
            column: number,
            row: number,
            isOver: boolean,
          ) => {
            if (!isOver) {
              // clear hover when leaving tile
              setHoverPlacement(null);
              return;
            }

            // compute width/height from item (desk or template)
            const w = item?.width ?? item?.desk?.width ?? 1;
            const hght = item?.height ?? item?.desk?.height ?? 1;
            const deskId = item?.desk?.id ?? null;

            setHoverPlacement({
              column,
              row,
              width: Math.max(1, w),
              height: Math.max(1, hght),
              deskId,
            });
          }}
        />,
      );
    }
  }

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="grid overflow-y-auto"
        style={
          tileSize
            ? {
                gridTemplateColumns: `repeat(${department.width}, ${tileSize}px)`,
                gridTemplateRows: `repeat(${department.height}, ${tileSize}px)`,
                // cap maxHeight to the computed available height so vertical
                // scroll area is reasonable on smaller screens
                maxHeight: availableHeight ? `${availableHeight}px` : undefined,
              }
            : {
                gridTemplateColumns: `repeat(${department.width}, 1fr)`,
              }
        }
      >
        {gridTiles}
        {desks.map((desk) => (
          <DeskTile
            key={desk.id}
            desk={desk}
            onSelectDesk={onSelectDesk}
            editMode={editMode}
            onDelete={() => deleteDesk(desk.id)}
            selected={desk.id === selectedDesk?.id}
          />
        ))}
      </div>
    </div>
  );
}
