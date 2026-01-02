import { useMemo, useRef, MutableRefObject } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";

type GridTableProps<T> = {
  rowData: unknown[];
  colDefs: ColDef[];
  onRowClick?: (row: T) => void;
  tableRef?: MutableRefObject<AgGridReact | null>;
};

ModuleRegistry.registerModules([AllCommunityModule]);
export const GridTable = <T,>({
  rowData,
  colDefs,
  tableRef,
  onRowClick = () => {},
}: GridTableProps<T>) => {
  const gridRef = useRef<AgGridReact | null>(null);
  const gridApi = tableRef || gridRef;

  const defaultColDef = useMemo(
    () => ({
      filter: true,
      headerClass: () => "header-one",
      resizable: true,
      sortable: true,
    }),
    []
  );

  const TableHandleSelects = () => {
    if (gridApi.current) {
      const rowsSelected = gridApi.current.api.getSelectedRows();
      onRowClick(rowsSelected as T);
    }
  };

  return (
    <div style={{ height: 500, width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        ref={gridApi}
        defaultColDef={defaultColDef}
        animateRows={true}
        onRowSelected={TableHandleSelects}
        rowSelection={"single"}
      />
    </div>
  );
};
