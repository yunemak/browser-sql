// FileUpload.jsx
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

function FileUpload({ conn, db }) {
	const [message, setMessage] = useState("");
	const [file, setFile] = useState(null);
	const { getRootProps, getInputProps } = useDropzone({
		disabled: !db,
		accept: {
			"text/csv": [".csv"],
		},
		onDrop: (acceptedFiles, fileRejections) => {
			// console.log(acceptedFiles, fileRejections);
			if (fileRejections.length === 0) {
				setFile(acceptedFiles[0]);
				setMessage("File accepted");
			} else {
				setMessage("Please upload a CSV file");
				setFile(null);
			}
		},
	});

	useEffect(() => {
		if (!file || !db) return;
		parseFile(conn, db, file, setMessage);
	}, [conn, db, file]);

	return (
		<div {...getRootProps()}>
			<p>Message: {message}</p>
			{file ? (
				<>
					<p>File Name: {file.name}</p>
					<p>File Size: {(file.size / 1024 ** 2).toFixed(2)} MiB</p>
				</>
			) : null}
			<input {...getInputProps()} />
			Upload Your CSV
		</div>
	);
}

async function parseFile(conn, db, file, setMessage) {
	try {
		setMessage("File is uploading...");
		const buffer = new Uint8Array(await file.arrayBuffer());
		await db.registerFileBuffer("uploaded.csv", buffer);
		setMessage("File upload is successfull!");
		await conn.query(
			"CREATE TABLE veri AS SELECT * FROM read_csv_auto('uploaded.csv')",
		);
		const result = await conn.query("SELECT * FROM veri");
		console.table(result.toArray().map((row) => row.toJSON()));
	} catch (e) {
		console.log(e);
		setMessage("File upload failed!");
	}
}

export default FileUpload;
