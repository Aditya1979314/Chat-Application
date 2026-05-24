import { useState } from "react";
import Input from "./Components/Input.jsx";
import Chatheader from "./Components/Chatheader.jsx";
import MessageBox from "./Components/MessageBox.jsx";

function App() {
  const [message, setmessage] = useState("");
  const [messages, setmessages] = useState([]);
  const [username, setusername] = useState("");
  const [usercreated, setusercreated] = useState(false);

  function onclickhandler() {
    if (!message.trim()) return;

    setmessages((prev) => [...prev, message]);
    setmessage("");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {!usercreated && (
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-center text-gray-800">
            Create Chat User
          </h1>

          <input
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter the username"
            value={username}
            onChange={(e) => setusername(e.target.value)}
          />

          <button
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
            onClick={() => {
              if (username) setusercreated(true);
            }}
          >
            Create
          </button>
        </div>
      )}

      {usercreated && (
        <div className="bg-white shadow-lg rounded-xl w-full max-w-2xl h-[85vh] flex flex-col overflow-hidden">
          <Chatheader username={username} />

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message, index) => {
              return <MessageBox key={index} message={message} />;
            })}
          </div>

          <div className="border-t p-4 bg-white">
            <Input
              message={message}
              setmessage={setmessage}
              onclickhandler={onclickhandler}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
