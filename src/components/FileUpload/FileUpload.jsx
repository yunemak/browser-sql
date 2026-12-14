// FileUpload.jsx
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { importCSV } from "@/services/databases/importCSV";
import styles from "./FileUpload.module.css";

function FileUpload({ conn, db }) {
	const [message, setMessage] = useState("");
	const [file, setFile] = useState(null);
	const [loading, setLoading] = useState(false);
	const [fileInfo, setFileInfo] = useState(null);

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
		async function getFile() {
			try {
				setLoading(true);
				setMessage("File is uploading...");

				const ret = await importCSV(conn, db, file);

				setFileInfo(ret);
				setMessage("File uploaded successfully!");
			} catch (error) {
				console.log(error);
				setMessage("File upload failed");
			} finally {
				setLoading(false);
			}
		}

		getFile();
	}, [conn, db, file]);

	return (
		<>
			{!file ? (
				<>
					<p>Upload Your CSV below</p>
					<div className={styles.uploadAreaContainer}>
						<div {...getRootProps()} className={styles.uploadArea}>
							<input {...getInputProps()} />
						</div>
					</div>
				</>
			) : null}
			<div>
				<p>Message: {message}</p>
				{file ? (
					<>
						<p>File Name: {file.name}</p>
						<p>
							File Size: {(file.size / 1024 ** 2).toFixed(2)} MiB
						</p>
					</>
				) : null}
				<div>
					{loading && <p>Loading...</p>}
					{fileInfo && (
						<div>
							<p>Table: {fileInfo.tableName}</p>
							<p>Rows: {fileInfo.rowCount}</p>
							<p>File: {fileInfo.fileName}</p>
						</div>
					)}
				</div>
			</div>
		</>
	);
}

export default FileUpload;
