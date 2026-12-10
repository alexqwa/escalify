"use client";

import { createColumnHelper } from "@tanstack/react-table";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { IconGripVertical } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { type DataTableFeatures } from "./data-table-features";

export type Colab = {
  id: string;
  name: string;
  phone: string;
  shift: string;
  sector: string;
  timeOff: number[];
  status: "active" | "withdrawn" | "vacation";
};

const columnHelper = createColumnHelper<DataTableFeatures, Colab>();

function DragHandle({ id }: { id: number }) {
  const { attributes, listeners } = useSortable({
    id,
  });
  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="text-muted-foreground size-7 hover:bg-transparent"
    >
      <IconGripVertical className="text-muted-foreground size-3" />
      <span className="sr-only">Drag to reorder</span>
    </Button>
  );
}

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={Number(row.original.id)} />,
  }),
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            table.getIsSomePageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("name", {
    header: "Nome",
  }),
  columnHelper.accessor("sector", {
    header: "Setor",
  }),
  columnHelper.accessor("phone", {
    header: "Telefone",
  }),
  columnHelper.accessor("shift", {
    header: "Turno",
  }),
  columnHelper.accessor("status", {
    header: "Status",
  }),
  columnHelper.accessor("timeOff", {
    header: "Folga Fixa",
  }),
]);
