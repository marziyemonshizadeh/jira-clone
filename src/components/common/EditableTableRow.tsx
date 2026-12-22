import { type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { TableCell, TableRow } from "../ui/table";
import { Loader } from "../ui/loader";

interface EditableTableRowProps {
  showEditModal?: boolean;
  children?: ReactNode;
  isLoading?: boolean;
  label?: ReactNode;
  content?: ReactNode;
  contentClassName?: string;
  labelClassName?: string;
}

function EditableTableRow({
  showEditModal,
  children,
  isLoading,
  label,
  content,
  contentClassName = "",
  labelClassName = "",
}: EditableTableRowProps) {
  //#region ---------- JSX
  return (
    <TableRow>
      <TableCell
        className={cn(
          "py-3 text-secondary-foreground font-normal ps-1 lg:w-120",
          labelClassName,
        )}
      >
        {label || "_"}
      </TableCell>
      <TableCell
        className={cn(
          "py-3 text-secondary-foreground font-normal pe-1",
          contentClassName,
        )}
      >
        {isLoading ? (
          <Loader
            variant="dots-pulse"
            size="xl"
            className="[&>div]:bg-[#1379f0]!"
          />
        ) : showEditModal ? (
          children
        ) : (
          <div className="min-h-10 flex items-center">{content || "_"}</div>
        )}
      </TableCell>
    </TableRow>
  );
  //#endregion
}

export default EditableTableRow;