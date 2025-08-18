import { useRef, useState, useEffect } from "react";
import { DeskTile } from "./DeskTile";
import { EmptyGridTile } from "./EmptyGridTile";
import { Department } from "@/models/Department";
import { Desk } from "@/models/Desk";
import { useDesks } from "@/hooks/useDesks";

interface DepartmentGridProps {
  department: Department;
}

export function DepartmentGrid({ department }: DepartmentGridProps) {
  if (!department.id) {
    return (
      <div className="text-center text-gray-500">No department selected</div>
    );
  }
  const {
    desks = [],
    isError: isErrorDesks,
    isLoading: isLoadingDesks,
    updateDesk,
  } = useDesks(department.id);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tileSize, setTileSize] = useState<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    // guard: if no container or no department yet, do nothing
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

  async function handleDropDesk(deskId: string, column: number, row: number) {
    updateDesk({ deskId, x: column, y: row });
  }

  const gridTiles = [];
  for (let x = 1; x <= department.width; x++) {
    for (let y = 1; y <= department.height; y++) {
      gridTiles.push(
        <EmptyGridTile
          key={`${x}-${y}`}
          column={x}
          row={y}
          onDropDesk={(deskId) => handleDropDesk(deskId, x, y)}
        />,
      );
    }
  }

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="grid rounded-2xl"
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
          <DeskTile key={desk.id} desk={desk} />
        ))}
      </div>
    </div>
  );
}
