import * as duckdb from "@duckdb/duckdb-wasm";

export async function initDB() {
	const bundle = await duckdb.selectBundle(duckdb.getJsDelivrBundles());

	// Make same origin
	const worker_url = URL.createObjectURL(
		new Blob([`importScripts("${bundle.mainWorker}");`], {
			type: "text/javascript",
		}),
	);

	// Create Web Worker
	const worker = new Worker(worker_url);

	// Create DB Logger
	const db = new duckdb.AsyncDuckDB(new duckdb.ConsoleLogger(), worker);

	// Run Database
	await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
	URL.revokeObjectURL(worker_url);

	// Create connection
	const conn = await db.connect();

	return {
		db,
		conn,
	};
}
