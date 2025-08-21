import { Desk } from "@/models/Desk";
import { DragType } from "@/models/DragType";
import { useDrop } from "react-dnd";

interface EmptyGridTileProps {
  column: number;
  row: number;
  onDropDesk: (desk: Desk) => void;
  onDropNewDesk: (payload: {
    identification: string;
    label: string;
    width: number;
    height: number;
    column: number;
    row: number;
  }) => void;
}

export function EmptyGridTile({
  column,
  row,
  onDropDesk,
  onDropNewDesk,
}: EmptyGridTileProps) {
  const [{ isOver, canDrop }, dropRef] = useDrop(
    () => ({
      accept: [DragType.DESK, DragType.DESK_TEMPLATE],
      drop: (item: any, monitor) => {
        if (!monitor) return;

        if (item?.type === DragType.DESK && item?.desk?.id) {
          onDropDesk?.(item.desk);
          return { handled: true };
        }

        if (monitor.getItemType() === DragType.DESK_TEMPLATE || item?.width) {
          const template = item;
          onDropNewDesk?.({
            identification: template.identification,
            label: template.label,
            width: template.width,
            height: template.height,
            column,
            row,
          });
          return { handled: true };
        }

        return { handled: false };
      },
      collect: (m) => ({
        isOver: m.isOver(),
        canDrop: m.canDrop(),
      }),
    }),
    [column, row, onDropDesk, onDropNewDesk],
  );

  return (
    <div
      ref={dropRef}
      className="border border-gray-300 dark:border-zinc-800"
      style={{
        gridColumn: column,
        gridRow: row,
      }}
    >
      <div
        className={`h-full w-full transition-colors ${
          isOver && canDrop ? "bg-blue-50/50" : "bg-transparent"
        }`}
      />
    </div>
  );
}
