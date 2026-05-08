import React, { useContext } from "react";
import NoticeBoard from "./NoticeBoard";

function GrandChild() {                         
  const data = useContext(NoticeBoard); // 👈 reading from board
  const[val,setVal] = data; //HOD msg and setHODmsg
  
  return (
    <div>
      <h1>{val}</h1>
      <button onClick={() => setVal("Updated Message")}>
        Update Message
      </button>
    </div>
  );
}

export default GrandChild;
