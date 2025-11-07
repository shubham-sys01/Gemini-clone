import React, { useEffect, useRef } from "react";
import { geminicontext } from "../context/context";
import { useContext } from "react";
import { assets } from "../assets/assets";
import Typed from "typed.js";

export const Main = () => {
  const value = useContext(geminicontext);
const inview = useRef()
    useEffect(() => {
        if(inview.current!=null){
      inview.current.scrollIntoView()}
    }, [value.resultdata])
    
  return (
    <div className="w-full max-h-[100vh] ">
      <nav class="flex justify-between items-center p-4 h-[8%]">
        <div class="flex items-center">
          <span className=" text-[25px] text-[#585858] tracking-wide">
            Gemini
          </span>
        </div>
        <div>
          <img
            src={assets.user_icon}
            alt="User Profile"
            class="w-10 h-10 rounded-full"
          />
        </div>
      </nav>
      {!value.showresult && (
        <div className="maincontainer mx-auto w-full md:w-3/4 py-10 md:py-20 flex flex-col h-[80%]">
          <div class="greet-section p-4">
            <div class="text-2xl font-bold  bg-gradient-to-r from-blue-600 via-green-500 to-indigo-400 bg-clip-text">
              <span className="text-transparent  text-5xl md:text-8xl">Hello User</span>
            </div>
            <div className="bg-linear-to-r from-cyan-500 to-blue-500 bg-clip-text">
              <p class=" text-transparent  font-bold text-5xl md:text-8xl">
                How can I help you?
              </p>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 p-4 gap-4 h-50   ">
            <div class="bg-[#dedede] rounded-lg justify-between shadow-lg p-4 flex flex-col  transition-transform transform hover:scale-105">
              <p class="text-gray-700 text-[15px] md:text-[20px] font-medium">
                Contextual conversation capabilities
              </p>
              <img
                src={assets.message_icon}
                alt="Icon 1"
                class="w-8 h-8 self-end mr-2"
              />
            </div>
            <div class="bg-[#dedede] rounded-lg justify-between shadow-lg p-4 flex flex-col  transition-transform transform hover:scale-105">
              <p class="text-gray-700 text-[15px] md:text-[20px] font-medium">
                Customizable responses based on user input
              </p>
              <img
                src={assets.compass_icon}
                alt="Icon 2"
                class="w-8 h-8 self-end mr-2"
              />
            </div>
            <div class="bg-[#dedede] rounded-lg justify-between shadow-lg p-4 flex flex-col  transition-transform transform hover:scale-105">
              <p class="text-gray-700 text-[15px] md:text-[20px] font-medium">
                Ability to generate human-like text
              </p>
              <img
                src={assets.code_icon}
                alt="Icon 3"
                class="w-8 h-8 self-end mr-2"
              />
            </div>
            <div class="bg-[#dedede] rounded-lg justify-between shadow-lg p-4 flex flex-col  transition-transform transform hover:scale-105">
              <p class="text-gray-700 text-[15px] md:text-[20px] font-medium">
                Support for multiple languages
              </p>
              <img
                src={assets.bulb_icon}
                alt="Icon 3"
                class="w-8 h-8 self-end mr-2"
              />
            </div>
          </div>
        </div>
      )}
      {value.showresult && (
        <div className="mx-auto w-3/4 py-20 flex flex-col h-[82%] overflow-auto scroll-smooth">
          <div className="result flex flex-col gap-6">
            <div className="userinfo flex gap-2 items-center userprompt">
              <img
                src={assets.user_icon}
                alt=""
                className="rounded-full w-12"
              />
              <span>{value.recentprompt}</span>
            </div>
            <div className="resultans flex gap-2  w-full">
              <img
                src={assets.gemini_icon}
                alt=""
                className="rounded-full w-12 h-12"
              />
              {!value.loading ? (
                <span className="mt-2  w-full">
                  <div dangerouslySetInnerHTML={{ __html: value.resultdata }} className=" prose  w-full " />
                  <span ref={inview}></span>
                </span>
              ) : (
                <div className="flex flex-col w-[100%]">
                  <div className="animated-gradient "></div>
                  <div className="animated-gradient "></div>
                  <div className="animated-gradient "></div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="bottom flex md:w-3/4 w-full px-4 mx-auto items-center  bg-[#dedede] shadow-lg rounded-full py-2  gap-3">
        <input
          type="text"
          
          placeholder="enter your prompt "
          value={value.input}
          onChange={(e) => {
            value.setinput(e.target.value);
            console.log(value.input);
          }}
          className="w-full py-4 outline-none"
          onKeyDown={(e) => {
            if (e.key == "Enter") value.send();
          }}
        />
        <img
          src={assets.gallery_icon}
          alt=""
          width={30}
          className="cursor-pointer"
        />
        <img
          src={assets.mic_icon}
          alt=""
          width={30}
          className="cursor-pointer"
        />
        <img
          src={assets.send_icon}
          alt=""
          width={30}
          className="cursor-pointer"
          onClick={() => value.send()}
          
        />
      </div>
    </div>
  );
};
