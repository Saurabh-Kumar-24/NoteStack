// import axios from "axios";
// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { FaFilePdf } from "react-icons/fa";
// const UploadNote = () => {

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [tags, setTags] = useState("");
//   const [file, setFile] = useState("");

//   const user = useSelector((state) => state.user.userData);
//   const userId = user._id;

//   const submitFile = async (e) => {
//     try {
//       e.preventDefault();

//       const formData = new FormData();
//       formData.append("title", title);
//       formData.append("description", description);
//       formData.append("tags", tags);
//       formData.append("file", file);
//       formData.append("userId", userId);

//       console.log(formData);

//       const result = await axios.post(
//         "http://localhost:6969/notes/upload",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         },
//       );
//       console.log("Data: ", result);
//       alert("Notes Uploaded Successfully");

//     } catch (error) {
//       console.log("Failed to submit file: ", error);
//     }
//   };

//   return (
//     <form className="flex h-full w-full max-w-[770px] flex-col items-center justify-start  p-5 md:border md:border-gray-300 lg:justify-center" onSubmit={submitFile}>
//       <h1 className="mb-5 text-2xl font-black">Upload Your Notes</h1>
//       <div className="mb-5 w-full max-w-[550px] ">
//         <input
//           type="text"
//           placeholder="Title(Required)"
//           required
//           onChange={(e) => setTitle(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 "
//         />
//       </div>
//       <div className="mb-5 w-full max-w-[550px] ">
//         <input
//           type="text"
//           placeholder="Description(Required)"
//           required
//           onChange={(e) => setDescription(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 "
//         />
//       </div>
//       <div className="mb-5 w-full max-w-[550px] ">
//         <input
//           type="text"
//           placeholder="Tags(Required)"
//           required
//           onChange={(e) => setTags(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 "
//         />
//       </div>
//       <div className="flex w-full max-w-[550px] items-center justify-center">
//         <label
//           htmlFor="dropzone-file"
//           className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100  "
//         >
//           <div className="flex flex-col items-center justify-center pb-6 pt-5">
//               {!file ? (
//                 <>
//               <svg
//               className="mb-4 h-8 w-8 text-gray-500 "
//               aria-hidden="true"
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 20 16"
//             >
//               <path
//                 stroke="currentColor"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2 "
//               />
//             </svg>
//             <p className="mb-2 text-sm text-gray-500">
//               <span className="font-semibold">Click to Upload</span> or drag and
//               drop
//             </p>
//             <p className="text-xs text-gray-500">PDF</p>
//             </>
//              ) : (
//               <>
//                <FaFilePdf className="text-red-500 text-5xl mb-3" />
//       <p className="text-sm font-semibold text-gray-700">{file.name}</p>
//       <p className="text-xs text-gray-500">PDF Selected</p>
//     </>
//   )}
//             <input
//               type="file"
//               placeholder="File"
//               accept="application/pdf"
//               required
//               id="dropzone-file"
//               onChange={(e) => setFile(e.target.files[0])}
//               className="hidden"
//             />
//           </div>
//         </label>
//       </div>
//       <button className="my-5 w-full max-w-[550px] rounded-xl bg-blue-500 py-3 font-bold text-white hover:bg-blue-600 " type="submit">
//         Submit
//       </button>
//     </form>
//   );
// };

// export default UploadNote;


// import axios from "axios";
// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { FaFilePdf } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const UploadNote = () => {

//     const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [tags, setTags] = useState("");
//   const [file, setFile] = useState(null);
//   const [uploadProgress, setUploadProgress] = useState(0);

//   const user = useSelector((state) => state.user.userData);
//   const userId = user._id;

//   // Convert file size
//   const formatFileSize = (size) => {
//     if (size < 1024) return size + " B";
//     else if (size < 1024 * 1024) return (size / 1024).toFixed(2) + " KB";
//     else return (size / (1024 * 1024)).toFixed(2) + " MB";
//   };

//   const submitFile = async (e) => {
//     try {
//       e.preventDefault();

//       const formData = new FormData();
//       formData.append("title", title);
//       formData.append("description", description);
//       formData.append("tags", tags);
//       formData.append("file", file);
//       formData.append("userId", userId);

//       const result = await axios.post(
//         "http://localhost:6969/notes/upload",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },

//           onUploadProgress: (progressEvent) => {
//             const percentCompleted = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setUploadProgress(percentCompleted);
//           },
//         }
//       );

//       console.log("Data: ", result);
//       alert("Notes Uploaded Successfully");

//       // Reset form
//       setTitle("");
//       setDescription("");
//       setTags("");
//       setFile(null);
//       setUploadProgress(0);

//        navigate("/profile");



//     } catch (error) {
//       console.log("Failed to submit file: ", error);
//     }
//   };

//   return (
//     <form
//       className="flex h-full w-full max-w-[770px] flex-col items-center justify-start p-5 md:border md:border-gray-300 lg:justify-center"
//       onSubmit={submitFile}
//     >
//       <h1 className="mb-5 text-2xl font-black">Upload Your Notes</h1>

//       {/* Title */}
//       <div className="mb-5 w-full max-w-[550px]">
//         <input
//           type="text"
//           placeholder="Title (Required)"
//           required
//           onChange={(e) => setTitle(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
//         />
//       </div>

//       {/* Description */}
//       <div className="mb-5 w-full max-w-[550px]">
//         <input
//           type="text"
//           placeholder="Description (Required)"
//           required
//           onChange={(e) => setDescription(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
//         />
//       </div>

//       {/* Tags */}
//       <div className="mb-5 w-full max-w-[550px]">
//         <input
//           type="text"
//           placeholder="Tags (Required)"
//           required
//           onChange={(e) => setTags(e.target.value)}
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
//         />
//       </div>

//       {/* File Upload */}
//       <div className="flex w-full max-w-[550px] items-center justify-center">
//         <label
//           htmlFor="dropzone-file"
//           className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100"
//         >
//           {!file ? (
//             <div className="flex flex-col items-center justify-center">
//               <p className="mb-2 text-sm text-gray-500">
//                 <span className="font-semibold">Click to Upload</span> or drag
//                 and drop
//               </p>
//               <p className="text-xs text-gray-500">PDF</p>
//             </div>
//           ) : (
//             <div className="flex flex-col items-center">
//               <FaFilePdf className="text-red-500 text-5xl mb-3" />

//               <p className="text-sm font-semibold text-gray-700">
//                 {file.name}
//               </p>

//               <p className="text-xs text-gray-500">
//                 Size: {formatFileSize(file.size)}
//               </p>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setFile(null);
//                   setUploadProgress(0);
//                 }}
//                 className="mt-3 text-red-500 text-xs underline"
//               >
//                 Remove File
//               </button>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="application/pdf"
//             required
//             id="dropzone-file"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="hidden"
//           />
//         </label>
//       </div>

//       {/* Upload Progress */}
//       {uploadProgress > 0 && (
//         <div className="w-full max-w-[550px] mt-4">
//           <div className="w-full bg-gray-200 rounded-full h-3">
//             <div
//               className="bg-blue-500 h-3 rounded-full"
//               style={{ width: `${uploadProgress}%` }}
//             ></div>
//           </div>

//           <p className="text-sm text-center mt-1">
//             Uploading: {uploadProgress}%
//           </p>
//         </div>
//       )}

//       {/* Submit Button */}
//       <button
//         className="my-5 w-full max-w-[550px] rounded-xl bg-blue-500 py-3 font-bold text-white hover:bg-blue-600"
//         type="submit"
//       >
//         Submit
//       </button>
//     </form>
//   );
// };

// export default UploadNote;//


import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FaFilePdf } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UploadNote = () => {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const user = useSelector((state) => state.user.userData);
  const userId = user?._id;

  // Convert file size
  const formatFileSize = (size) => {
    if (size < 1024) return size + " B";
    else if (size < 1024 * 1024) return (size / 1024).toFixed(2) + " KB";
    else return (size / (1024 * 1024)).toFixed(2) + " MB";
  };

  const submitFile = async (e) => {

    try {

      e.preventDefault();

      if (!file) {
        alert("Please upload a file");
        return;
      }

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("tags", tags);
      formData.append("file", file);
      formData.append("userId", userId);

      const token = localStorage.getItem("token");

      const result = await axios.post(
        "http://localhost:6969/notes/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          },

          onUploadProgress: (progressEvent) => {

            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );

            setUploadProgress(percentCompleted);
          }
        }
      );

      console.log(result);

      alert("Notes Uploaded Successfully");

      // Reset form
      setTitle("");
      setDescription("");
      setTags("");
      setFile(null);
      setUploadProgress(0);

      navigate("/profile");

    } catch (error) {

      console.log("Upload error:", error);
      alert("Upload failed");

    }
  };

  return (

    <form
      className="flex h-full w-full max-w-[770px] flex-col items-center justify-start p-5 md:border md:border-gray-300 lg:justify-center"
      onSubmit={submitFile}
    >

      <h1 className="mb-5 text-2xl font-black">
        Upload Your Notes
      </h1>

      {/* Title */}
      <div className="mb-5 w-full max-w-[550px]">
        <input
          type="text"
          placeholder="Title (Required)"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
        />
      </div>

      {/* Description */}
      <div className="mb-5 w-full max-w-[550px]">
        <input
          type="text"
          placeholder="Description (Required)"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
        />
      </div>

      {/* Tags */}
      <div className="mb-5 w-full max-w-[550px]">
        <input
          type="text"
          placeholder="Tags (Required)"
          required
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm"
        />
      </div>

      {/* File Upload */}

      <div className="flex w-full max-w-[550px] items-center justify-center">

        <label
          htmlFor="dropzone-file"
          className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100"
        >

          {!file ? (

            <div className="flex flex-col items-center justify-center">

              <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">
                  Click to Upload
                </span> or drag and drop
              </p>

              <p className="text-xs text-gray-500">
                PDF Only
              </p>

            </div>

          ) : (

            <div className="flex flex-col items-center">

              <FaFilePdf className="text-red-500 text-5xl mb-3" />

              <p className="text-sm font-semibold text-gray-700">
                {file.name}
              </p>

              <p className="text-xs text-gray-500">
                Size: {formatFileSize(file.size)}
              </p>

              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setUploadProgress(0);
                }}
                className="mt-3 text-red-500 text-xs underline"
              >
                Remove File
              </button>

            </div>

          )}

          <input
            type="file"
            accept="application/pdf"
            required
            id="dropzone-file"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
          />

        </label>

      </div>

      {/* Upload Progress */}

      {uploadProgress > 0 && (

        <div className="w-full max-w-[550px] mt-4">

          <div className="w-full bg-gray-200 rounded-full h-3">

            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            ></div>

          </div>

          <p className="text-sm text-center mt-1">
            Uploading: {uploadProgress}%
          </p>

        </div>

      )}

      {/* Submit Button */}

      <button
        className="my-5 w-full max-w-[550px] rounded-xl bg-blue-500 py-3 font-bold text-white hover:bg-blue-600"
        type="submit"
      >
        Submit
      </button>

    </form>

  );
};

export default UploadNote;