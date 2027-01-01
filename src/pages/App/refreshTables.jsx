import { importCSV } from "@/services/databases/importCSV";

function refreshImport(e, conn, db, setFiles) {
	const importedFiles = Array.from(e.target.files) ?? [];
	if (importedFiles.length == 0) return;
	if (!db || !conn) {
		console.log("Database is not ready");
	}

	setFiles((prev) => [...prev, ...importedFiles]);
	async function importCSVFiles() {
		try {
			await Promise.all(
				importedFiles.map((file) => importCSV(conn, db, file)),
			);
		} catch (err) {
			console.error("CSV import error:", err);
		} finally {
			e.target.value = "";
		}
	}
	importCSVFiles();
}

export default refreshImport;
