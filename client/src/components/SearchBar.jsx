


import axios from "axios";
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useSelector } from "react-redux";

const SearchBar = () => {

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState("");

  const user = useSelector((state) => state.user.userData);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {

      const notes = await axios.get("http://localhost:6969/notes/getFiles", {
        params: {
          title: searchQuery,
        },
      });

      console.log(notes.data.data);

      if (notes.data.data.length > 0) {
        setSearchResults(notes.data.data);
        setSearchStatus("Found");
      } else {
        setSearchResults([]);
        setSearchStatus("Not-Found");
      }

    } catch (error) {
      console.log("Error Fetching Notes: ", error);
    }
  };

  const showPDF = (files) => {
    window.open(`http://localhost:6969/files/${files}`, "_blank", "noreferrer");
  };

  return (
    <div className="h-heightWithoutNavbar flex flex-col items-center justify-start p-4">
     

      {/* Search Bar */}
      <div className="flex w-full items-center justify-center">
        <form
          className="w-full max-w-[700px] rounded-xl border border-black bg-[#374151] p-4"
          onSubmit={handleSearch}
        >
          <div className="flex items-center justify-between">

            <FaSearch className="text-2xl text-white" />

            <input
              type="search"
              placeholder="Search for Notes"
              className="ml-3 w-full bg-[#374151] text-white outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
            >
              Search
            </button>

          </div>
        </form>
      </div>

      {/* Documents */}
      <div className="mt-5 grid w-full max-w-[1200px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {searchStatus === "Found" &&
          searchResults.map((notes) => (
            <div
              key={notes._id}
              className="flex flex-col rounded-xl bg-[#374151] p-4 text-white shadow-lg"
            >

              {/* File Name */}
              <p className="text-sm">
                <span className="font-bold">File Name: </span>
                {notes.fileName}
              </p>

              {/* Description */}
              <p className="text-sm mt-1">
                <span className="font-bold">Description: </span>
                {notes.fileDescription}
              </p>

              {/* Uploaded By */}
              <p className="text-sm mt-1">
                <span className="font-bold">Uploaded By: </span>
                {notes.uploadedBy?.firstName} {notes.uploadedBy?.lastName}
              </p>

              {/* Show PDF Button */}
              <button
                onClick={() => showPDF(notes.files)}
                className="mt-3 rounded bg-blue-500 px-3 py-2 text-sm font-semibold hover:bg-blue-600"
              >
                Show PDF
              </button>

            </div>
          ))}

        {searchStatus === "Not-Found" && (
          <div className="col-span-full text-center text-gray-600">
            No Notes Found
          </div>
        )}

      </div>

    </div>
  );
};

export default SearchBar;