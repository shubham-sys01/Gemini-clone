import React, { useContext, useState } from "react";
import { assets } from "../assets/assets.js";
import { geminicontext } from "../context/context.jsx";
export const Sidebar = () => {
  const [show, setShow] = useState(true);
  const value = useContext(geminicontext);
  return (
    <div
      className={`h-[100vh] bg-[#dedede] ${
        show ? "w-1/6" : "w-fit"
      }   flex-col justify-between gap-2.5  px-3 py-5 md:flex hidden`}
    >
      <div className="first flex flex-col gap-3.5">
        <div
          className={`top flex flex-col gap-3.5 ${show ? "" : "items-center"} `}
        >
          <img
            src={assets.menu_icon}
            alt=""
            className="w-7"
            onClick={() => setShow(!show)}
          />
          <div className="newchat flex gap-2.5 bg-[#a2a2a2] w-fit rounded-full p-2 px-3 " onClick={()=>value.newchat()}>
            <img src={assets.plus_icon} alt="" className="w-5" />
            {show && <span className="text-[17px] ">new chat</span>}
          </div>
        </div>
        {show && (
          <div className="mid flex flex-col gap-1.5">
            <span className="text-lg capitalize font-bold ">Recent</span>
            {value.prevprompt.map((item, index) => {
              return (
                <div className="recents flex flex-col px-2 gap-2 "key={index}>
                  <div className="recent flex gap-2 hover:bg-[#a2a2a2] transition-all cursor-pointer duration-500 rounded-full p-1 items-center   " onClick={()=> { value.send(item)}}>
                    <img src={assets.message_icon} alt="" className="w-8" />
                    <span className="font-semibold">{item}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="btm flex flex-col gap-2">
        <a
          href="/"
          className="flex items-center gap-2 hover:bg-[#a2a2a2]  rounded-full cursor-pointer px-3 py-2 transition-all duration-500"
        >
          <img src={assets.question_icon} alt="" width={30} />{" "}
          {show && <span className="font-semibold">Help</span>}
        </a>
        <a
          href="/"
          className="flex items-center gap-2 hover:bg-[#a2a2a2] rounded-full cursor-pointer px-3 py-2 transition-all duration-500"
        >
          <img src={assets.history_icon} alt="" width={30} />{" "}
          {show && <span className="font-semibold">Activity</span>}
        </a>
        <a
          href="/"
          className="flex items-center gap-2 hover:bg-[#a2a2a2] rounded-full cursor-pointer px-3 py-2 transition-all duration-500"
        >
          <img src={assets.setting_icon} alt="" width={30} />{" "}
          {show && <span className="font-semibold">Settings</span>}
        </a>
      </div>
    </div>
  );
};
