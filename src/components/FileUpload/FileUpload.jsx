// FileUpload.jsx
import { useDropzone } from "react-dropzone";

const FileUpload = () => {
	const { getRootProps, getInputProps } = useDropzone({
		accept: {
			"text/csv": [".csv"],
		},
		onDrop: (acceptedFiles, fileRejections) => {
			if (fileRejections.length !== 0) {
				console.log("Please upload a CSV file");
			} else {
				console.log("File accepted");
			}
		},
	});

	console.log(getRootProps());

	return (
		<div {...getRootProps()}>
			<input {...getInputProps()} />
			Upload Your CSV
		</div>
	);
};

export default FileUpload;
