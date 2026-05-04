import React from "react";

const About = () => {
  return (
    <div className="h-heightWithoutNavbar flex flex-col items-center justify-start p-5 lg:flex-row bg-sky-100 shadow-md">
      <div className="grid h-full w-full place-content-center">
        <img
          src="./aboutUs.svg"
          alt=""
          className="w-[300px] sm:w-[400px]  md:w-[450px] lg:w-[600px]"
        />
      </div>
      <div className="flex h-full  w-full flex-col items-center justify-center">
        <div className="">
          <h1 className="relative w-fit text-2xl font-bold before:absolute before:top-[90%] before:h-[3px] before:w-[60%] before:bg-[#2563eb] lg:text-4xl lg:before:top-full">
            About Us
          </h1>
          <p className="mt-1 text-[15px] lg:mt-3">
           NoteStack is a digital platform built to make studying easier for students. It allows users to upload, organize, and share PDF notes in a simple and efficient way. By bringing all study resources into one place, NoteStack helps students stay organized and learn smarter.
          </p>
        </div>
        <div className="">
          <h1 className="relative w-fit text-2xl font-bold before:absolute before:top-[90%] before:h-[3px] before:w-[60%] before:bg-[#2563eb] lg:text-4xl lg:before:top-full">
            Who We Are:
          </h1>
          <p className="mt-1 text-[15px] lg:mt-3">
            NoteStack is a student-focused platform designed to make learning resources easier to find, share, and organize. Built with a passion for technology and education, we aim to create a space where students can collaborate and support each other through shared knowledge.
          </p>
        </div>
        <div className="">
          <h1 className="relative w-fit text-2xl font-bold before:absolute before:top-[90%] before:h-[3px] before:w-[60%] before:bg-[#2563eb] lg:text-4xl lg:before:top-full">
            Our Mission:
          </h1>
          <p className="mt-1 text-[15px] lg:mt-3">
            We strive to simplify the way students access study materials by creating a single platform where notes can be shared and discovered easily. Our goal is to help students learn smarter, stay organized, and succeed academically.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
