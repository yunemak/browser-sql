// FileUpload.jsx
import { useState } from "react";
import { useDropzone } from "react-dropzone";

const FileUpload = () => {
	const [message, setMessage] = useState("");
	const [fileName, setFileName] = useState("");
	const { getRootProps, getInputProps } = useDropzone({
		accept: {
			"text/csv": [".csv"],
		},
		onDrop: (acceptedFiles, fileRejections) => {
			console.log(acceptedFiles, fileRejections);
			if (fileRejections.length === 0) {
				setFileName(acceptedFiles[0].name);
				setMessage("File accepted");
			} else {
				setMessage("Please upload a CSV file");
				setFileName("");
			}
		},
	});

	return (
		<div {...getRootProps()}>
			<p>Message: {message}</p>
			{fileName ? <p>File Name: {fileName}</p> : null}
			<input {...getInputProps()} />
			Upload Your CSV
		</div>
	);
};

export default FileUpload;
