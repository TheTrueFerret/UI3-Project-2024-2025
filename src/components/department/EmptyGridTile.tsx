import { DragType } from "@/models/DragType";
import { useDrop } from "react-dnd";

interface EmptyGridTileProps {
  column: number;
  row: number;
  onDropDesk: (deskId: string) => void;
}

export function EmptyGridTile({ column, row, onDropDesk }: EmptyGridTileProps) {
  const [{ isOver }, dropRef] = useDrop(
    () => ({
      accept: [DragType.DESK],
      drop: (item: { desk: { id: string }; type: string }) => {
        onDropDesk(item.desk.id);
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }),
    [],
  );

  return (
    <div
      ref={dropRef}
      className="border border-gray-800 dark:border-zinc-400"
      style={{
        gridColumn: column,
        gridRow: row,
      }}
    ></div>
  );
}
