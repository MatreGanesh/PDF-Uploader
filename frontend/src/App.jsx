import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState("");
  const [allImages, setAllImages] = useState([]);
  // 👇 Add this near top with other state
  const [selectedPdf, setSelectedPdf] = useState(null);

  const submitImage = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    console.log(title, file);

    const result = await axios.post(
      "http://localhost:8000/upload-files",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    console.log("Result :", result);
  };

  const getPDF = async () => {
    const result = await axios.get("http://localhost:8000/get-files");
    console.log(result.data.data);
    setAllImages(result.data.data);
  };

  useEffect(() => {
    getPDF();
  }, [allImages]);

  // const handleOpenPdf = (pdf) => {
  //   window.open(`http://localhost:8000/files/${pdf}`);
  // };

  // 👇 Update this function
  const handleOpenPdf = (pdf) => {
    setSelectedPdf(`http://localhost:8000/files/${pdf}`);
  };

  return (
    <div className="w-full h-full">
      <div className="md:flex justify-between items-start">
        <div className="w-full md:w-7xl my-2">
          <form className="p-2 space-y-4" onSubmit={submitImage}>
            <h2 className="text-center text-4xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-transparent bg-clip-text mb-6">
              PDF Uploader Simulator
            </h2>
            <div className="">
              <label
                htmlFor="title"
                className="text-lg font-bold text-pink-600"
              >
                Title :
              </label>
              <input
                id="title"
                type="text"
                required
                className="w-full p-2 border rounded-md focus:outline-none"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="">
              <label htmlFor="file" className="text-lg font-bold text-pink-600">
                File Upload :
              </label>
              <input
                id="file"
                type="file"
                accept="application/pdf"
                required
                className="w-full p-2 border rounded-md focus:outline-none"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>
            <button
              type="submit"
              className="p-0.5 rounded-sm from-indigo-400 via-pink-500 to-purple-500 bg-gradient-to-r hover:text-white"
            >
              <span className="block text-black px-4 py-1 font-semibold rounded-md bg-white hover:bg-transparent hover:text-white transition">
                Submit
              </span>
            </button>
          </form>
        </div>
        <div className="w-full flex flex-col items-center justify-center p-5">
          <h4 className="text-center text-4xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-transparent bg-clip-text mb-6">
            Uploaded PDF
          </h4>
          <div className="flex flex-wrap gap-5 justify-between p-4">
            {allImages.map((data, index) => (
              <div key={index}>
                <h6>Title: {data.title}</h6>
                <button
                  className="px-4 py-1 border rounded-md bg-orange-700 text-white"
                  onClick={() => handleOpenPdf(data.pdf)}
                >
                  Show PDF
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full px-10 py-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 text-transparent bg-clip-text mb-1">
            Open PDF
          </h1>
          {selectedPdf ? (
            <iframe
              src={selectedPdf}
              title="PDF Viewer"
              className="w-full min-h-[800px] border rounded-md"
            />
          ) : (
            <p className="text-gray-500">Select a PDF to preview</p>
          )}
        </div>
      </div>
    </div>
  );
}
