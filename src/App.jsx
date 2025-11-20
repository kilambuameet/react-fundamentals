//

import { useEffect, useRef, useState } from "react";
import Buttons from "./components/Buttons";
import Form from "./components/Form";
import { getUsers } from "./api/userApi";

function App() {
  const divRef = useRef();
  const inputRef = useRef();
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleButtonClick = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <>
      <div className="container mx-auto px-6 py-4">
        <h2>hello world</h2>
        <div ref={divRef}>For use Ref</div>
        <Buttons
          variant="primary"
          size="medium"
          title="Click Click"
          onClick={handleButtonClick}
        />

        <input type="text" placeholder="Using Ref" ref={inputRef} />

        {loading && <p className="text-blue-500">Loading users...</p>}

        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {user.map((u) => (
              <div
                key={u.id}
                className="flex items-center gap-4 p-4 bg-white shadow-md rounded-xl border"
              >
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-16 h-16 rounded-full object-cover border"
                />

                <div>
                  <h3 className="text-lg font-bold">{u.name}</h3>
                  <p className="text-gray-600 truncate w-50">{u.email}</p>
                  <p className="text-gray-500">{u.address}</p>
                  <p className="text-gray-400 text-sm">Age: {u.age}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Form existingUsers={user} />
    </>
  );
}

export default App;
