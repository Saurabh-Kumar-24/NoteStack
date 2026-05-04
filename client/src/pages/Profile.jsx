

import React, { useEffect, useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { removeUserData, setUserData } from "../redux/slices/user-slice";

const Profile = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user.userData);

  const [userFiles, setUserFiles] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [bio, setBio] = useState(user?.userBio || "");
  const [newProfileImage, setNewProfileImage] = useState(null);

  const userId = user?._id;

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-bold">
        Loading Profile...
      </div>
    );
  }

  /* FETCH USER FILES */

  useEffect(() => {

    if (!userId) return;

    const getUserFiles = async () => {

      
      const result = await axios.get(
        `http://localhost:6969/notes/getFiles/${userId}`
      );  // 4
// const token = localStorage.getItem("token");
//         const result = await axios.get(
//   `http://localhost:6969/notes/getFiles/${userId}`,
//   {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   }
// );
      


      setUserFiles(result.data.data);

    };

    getUserFiles();

  }, [userId]);

  /* DELETE FILE */

  const deleteFile = async (id) => {

    try {

      if (!window.confirm("Delete this file?")) return;

      await axios.delete(`http://localhost:6969/notes/delete/${id}`); // 6

//       const token = localStorage.getItem("token");

// await axios.delete(
//   `http://localhost:6969/notes/delete/${id}`,
//   {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   }
// );

      setUserFiles((prev) => prev.filter((file) => file._id !== id));

    } catch (error) {

      console.log(error);

    }

  };

  /* DELETE ACCOUNT */

  const deleteAccount = async () => {

    try {

      const confirmDelete = window.confirm(
        "Are you sure you want to permanently delete your account?"
      );

      if (!confirmDelete) return;

      await axios.delete(
        `http://localhost:6969/auth/deleteUser/${user._id}`
      );  // 7

  //     const token = localStorage.getItem("token");
  //     await axios.delete(
  //        `http://localhost:6969/auth/deleteUser/${user._id}`,
  //         {
  //   headers: {
  //     Authorization: `Bearer ${token}`
  //   }
  // }
         
  //      ); 


      alert("Account deleted successfully");

      dispatch(removeUserData());

      navigate("/signup");

    } catch (error) {

      console.log("Error deleting account:", error);

    }

  };

  /* UPDATE PROFILE */

  const updateProfile = async () => {

    try {

      const formData = new FormData();

      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("userBio", bio);

      if (newProfileImage) {
        formData.append("profileImage", newProfileImage);
      }

      const result = await axios.put(
        `http://localhost:6969/auth/updateUser/${user._id}`,
        formData
      );  // 8

//       const token = localStorage.getItem("token");

// axios.post(
//   "http://localhost:6969/notes/upload",
//   formData,
//   {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   }
// )

      alert("Profile updated successfully");

      dispatch(setUserData(result.data.user));

      setIsEditing(false);

    } catch (error) {

      console.log(error);

    }

  };

  const numberofUploads = userFiles.length;
  const numberofFiles = userFiles.length;

  return (

      
   <div className="min-h-screen flex justify-center bg-sky-100 py-10">
   

      <div className="flex w-full max-w-6xl bg-sky-100 shadow-md rounded-2xl shadow-xl overflow-hidden lg:flex-row flex-col">
       

        {/* LEFT PROFILE SECTION */}

        <div className="flex flex-col items-center w-full lg:w-[40%] p-6 border-r">

       

  <div className="relative flex items-center justify-center">

  {/* Animated Border */}
  <div className="absolute h-[205px] w-[205px] rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow"></div>

 

  {/* Profile Image */}
  <div className="h-[195px] w-[195px] overflow-hidden rounded-full border-2 border-white shadow-xl z-10">
     <img src={ user?.profileImage ? `http://localhost:6969${user.profileImage}` : "/default-profile.png"
 }
      alt="userprofile"
      className="w-full h-full object-cover"
    />
  </div>

</div>


          {/* USER INFO */}

          <div className="mt-4 text-center">

            <h2 className="text-3xl font-bold text-gray-800">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-blue-500 font-semibold">
              @{user.userName}
            </p>

            <p className="text-gray-600 mt-2 max-w-sm">
              <span className="font-semibold text-gray-800">
                Bio:
              </span>{" "}
              {user.userBio}
            </p>

          </div>

          {/* EMAIL PHONE */}

          <div className="mt-4 bg-gray-50 p-4 rounded-lg shadow-sm w-full text-center">

            <p className="text-gray-700">
              <span className="font-semibold">📧 Email:</span>{" "}
              {user.userEmail}
            </p>

            <p className="text-gray-700 mt-1">
              <span className="font-semibold">📱 Phone:</span>{" "}
              {user.userMobile}
            </p>

          </div>

          {/* COUNTERS */}

          <div className="flex gap-10 mt-6">

            <div className="text-center">

              <p className="text-sm text-gray-500">
                Uploads
              </p>

              <p className="text-4xl font-bold text-blue-600">
                {numberofUploads}
              </p>

            </div>

            <div className="text-center">

              <p className="text-sm text-gray-500">
                Files
              </p>

              <p className="text-4xl font-bold text-blue-600">
                {numberofFiles}
              </p>

            </div>

          </div>

          {/* EDIT BUTTON */}

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            Edit Profile
          </button>

          {/* EDIT FORM */}

          {isEditing && (

            <div className="mt-4 flex flex-col gap-3 w-full">

              <input
                type="text"
                value={firstName}
                onChange={(e) =>
                  setFirstName(e.target.value)
                }
                className="border p-2 rounded"
                placeholder="First Name"
              />

              <input
                type="text"
                value={lastName}
                onChange={(e) =>
                  setLastName(e.target.value)
                }
                className="border p-2 rounded"
                placeholder="Last Name"
              />

              <textarea
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
                className="border p-2 rounded"
                placeholder="Bio"
              />

              <input
                type="file"
                onChange={(e) =>
                  setNewProfileImage(e.target.files[0])
                }
              />

              <button
                onClick={updateProfile}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Save Changes
              </button>

            </div>

          )}

          {/* DELETE ACCOUNT */}

          <button
            onClick={deleteAccount}
            className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            Delete Account
          </button>

        </div>

        {/* RIGHT DOCUMENTS SECTION */}

        <div className="w-full lg:w-[60%] p-6">

          <h1 className="text-2xl font-bold mb-6">
            My Documents
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

            {userFiles.length === 0 && (

              <p className="text-gray-500 col-span-2 text-center">
                You haven't uploaded any notes yet.
              </p>

            )}

            {userFiles.map((file) => (

              <div
                key={file._id}
                className="flex items-center justify-between p-4 bg-white rounded-lg shadow hover:shadow-lg hover:scale-[1.02] transition"
              >

                <a
                  href={`http://localhost:6969/files/${file.files}`}
                  target="_blank"
                  className="flex items-center gap-2"
                >

                  <p className="font-semibold text-gray-700">
                    {file.fileName}
                  </p>

                  <FaExternalLinkAlt size={12} />

                </a>

                <button
                  onClick={() => deleteFile(file._id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
};

export default Profile;
