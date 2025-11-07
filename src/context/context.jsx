import React, { useState } from "react";
import { createContext } from "react";
import result from "../config/gemini";
export const geminicontext = createContext(0);

const Geminicont = ({ children }) => {
  const [input, setinput] = useState("");
  const [recentprompt, setrecentprompt] = useState("");
  const [prevprompt, setprevprompt] = useState([]);
  const [showresult, setShowresult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultdata, setResultdata] = useState("");

    const newchat = ()=>{
        setLoading(false);
        setShowresult(false);
    }
  const send = async (prompt) => {
    setResultdata("");
    setLoading(true);
    setShowresult(true);
    setrecentprompt(input);
    let responsearray;
    if (prompt !== undefined) {
      const response = await result(prompt);
      setResultdata(response)
      setrecentprompt(prompt)
    } else {
      setprevprompt((prev) => [...prev, input]);
      const response = await result(input);
      setResultdata(response)
    }
    setLoading(false);
    setinput("");
  };

  const value = {
    input,
    setinput,
    recentprompt,
    setrecentprompt,
    prevprompt,
    setprevprompt,
    showresult,
    setShowresult,
    loading,
    setLoading,
    resultdata,
    setResultdata,
    send,newchat
  };
  return (
    <div>
      <geminicontext.Provider value={value}>{children}</geminicontext.Provider>
    </div>
  );
};

export default Geminicont;
