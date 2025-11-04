// ✅ frontend/components/DataTable.js
export default function DataTable({ columns, data }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx} className="even:bg-gray-50">
                {columns.map((col) => (
                  <td
                    key={col}
                    className="px-6 py-3 text-sm text-gray-700 border-b"
                  >
                    {/* ✅ Format date properly */}
                    {col === "date" && row[col]
                      ? new Date(row[col]).toISOString().split("T")[0]
                      : row[col] || "-"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center py-4 text-gray-500"
              >
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
