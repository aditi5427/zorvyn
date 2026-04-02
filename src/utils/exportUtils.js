const downloadFile = (content, fileName, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
};

export const exportTransactionsCSV = (transactions) => {
    const headers = ["id", "date", "description", "amount", "category", "type"];
    const rows = transactions.map((item) =>
        [
            item.id,
            item.date,
            item.description,
            item.amount,
            item.category,
            item.type,
        ]
            .map((value) => `"${String(value).replace(/"/g, '""')}"`)
            .join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    downloadFile(csv, "transactions.csv", "text/csv;charset=utf-8;");
};

export const exportTransactionsJSON = (transactions) => {
    downloadFile(
        JSON.stringify(transactions, null, 2),
        "transactions.json",
        "application/json;charset=utf-8;",
    );
};
