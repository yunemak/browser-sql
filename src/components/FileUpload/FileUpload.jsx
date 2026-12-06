// FileUpload.jsx
import { useState } from "react";
import { useDropzone } from "react-dropzone";

const FileUpload = () => {
	const [message, setMessage] = useState("");
	const [file, setFile] = useState(null);
	const { getRootProps, getInputProps } = useDropzone({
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
};

export default FileUpload;
