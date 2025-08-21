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
  updateDesk: (UseMutateFunction<Desk[], Error, Desk, unknown>);
  deleteDesk: (UseMutateFunction<Desk[], Error, string, unknown>);
  createDesk: (UseMutateFunction<Desk[], Error, Desk, unknown>);
  selectedDesk: Desk | null;
}

export function DepartmentGrid({
  department,
  onSelectDesk,
  editMode,
  desks,
  updateDesk,
  deleteDesk,
  createDesk,
  selectedDesk
}: DepartmentGridProps) {
  if (!department.id) {
    return (
      <div className="text-center text-gray-500">No department selected</div>
    );
  }

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tileSize, setTileSize] = useState<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !department) return;

    const ro = new ResizeObserver(() => {
      const width = el.clientWidth;
      if (!width) return;
      const size = Math.max(1, Math.floor(width / department.width));
      setTileSize(size);
    });

    ro.observe(el);

    // set initial size
    const initialWidth = el.clientWidth;
    if (initialWidth) {
      setTileSize(Math.max(1, Math.floor(initialWidth / department.width)));
    }

    return () => ro.disconnect();
  }, [department?.width]);

  async function handleDropDesk(desk: Desk, column: number, row: number) {
    updateDesk({
      ...desk,
      x: column,
      y: row,
    });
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
        isPermanent: false
      });
    } catch (err) {
      console.error("Failed to create desk", err);
    }
  }

  const gridTiles = [];
  for (let x = 1; x <= department.width; x++) {
    for (let y = 1; y <= department.height; y++) {
      gridTiles.push(
        <EmptyGridTile
          key={`${x}-${y}`}
          column={x}
          row={y}
          onDropDesk={(desk) => handleDropDesk(desk, x, y)}
          onDropNewDesk={(template) =>
            handleDropNewDesk({ ...template, column: x, row: y, identification: template.identification || "default-id" })
          }
        />,
      );
    }
  }

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="grid max-h-[500px] overflow-hidden overflow-y-auto"
        style={
          tileSize
            ? {
                gridTemplateColumns: `repeat(${department.width}, ${tileSize}px)`,
                gridTemplateRows: `repeat(${department.height}, ${tileSize}px)`,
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
