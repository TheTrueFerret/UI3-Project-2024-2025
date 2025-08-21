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
  highlight?: boolean;
  highlightInvalid?: boolean;
  onHoverPlacement?: (
    item: any,
    column: number,
    row: number,
    isOver: boolean,
  ) => void;
}

export function EmptyGridTile({
  column,
  row,
  onDropDesk,
  onDropNewDesk,
  highlight = false,
  highlightInvalid = false,
  onHoverPlacement,
}: EmptyGridTileProps) {
  const [{ isOver, canDrop }, dropRef] = useDrop(
    () => ({
      accept: [DragType.DESK, DragType.DESK_TEMPLATE],
      drop: (item: any, monitor) => {
        if (!monitor) return;

        if (item?.type === DragType.DESK && item?.desk?.id) {
          onDropDesk?.(item.desk);
          onHoverPlacement?.(null, column, row, false);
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
          onHoverPlacement?.(null, column, row, false);
          return { handled: true };
        }

        return { handled: false };
      },
      // called frequently while item is over this tile — we use it to forward
      // the hover origin to the parent DepartmentGrid so it can highlight the
      // full rectangle of the item
      hover: (
        item: any,
        monitor: { isOver: (arg0: { shallow: boolean }) => any },
      ) => {
        // Use shallow to avoid nested hover calls when dragging over children
        const shallowIsOver = monitor.isOver({ shallow: true });
        onHoverPlacement?.(item, column, row, !!shallowIsOver);
      },
      collect: (m) => ({
        isOver: m.isOver(),
        canDrop: m.canDrop(),
      }),
    }),
    [column, row, onDropDesk, onDropNewDesk, onHoverPlacement],
  );

  // highlight precedence: explicit highlight from DepartmentGrid (multi-tile)
  // > tile isOver & canDrop > default transparent
  const bgClass = highlight
    ? highlightInvalid
      ? "bg-rose-600/70"
      : "bg-blue-50/50"
    : isOver && canDrop
      ? "bg-blue-50/50"
      : "bg-transparent";

  return (
    <div
      ref={dropRef}
      className="border border-gray-300 dark:border-zinc-800"
      style={{
        gridColumn: column,
        gridRow: row,
      }}
    >
      <div className={`h-full w-full transition-colors ${bgClass}`} />
    </div>
  );
}
