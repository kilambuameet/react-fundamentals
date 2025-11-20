import { useState } from "react";
import Buttons from "./Buttons";
import { createUser } from "../api/userApi";

const Form = ({ existingUsers }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !address || !email) {
      setMessage("Please Fill all Fields");
      return;
    }

    const duplicate = existingUsers.find(
      (u) => u.name === name && u.email === email && u.address === address
    );
    if (duplicate) {
      setMessage("User already exists");
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      const formData = { name, email, address };
      await createUser(formData);
      setMessage("User Created Successfull");
      setName("");
      setEmail("");
      setAddress("");
    } catch (err) {
      setMessage(`Failed to create user: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="container mx-auto px-6 py-4 space-y-5"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="block mb-1 font-medium">Name</label>
        <input
          type="text"
          name="name"
          className="w-full border px-3 py-2 rounded-lg outline-none focus:ring focus:ring-blue-300"
          onChange={(e) => {
            setName(e.target.value);
          }}
          value={name}
        />
        {name}
      </div>

      <div>
        <label className="block mb-1 font-medium">Email</label>
        <input
          type="email"
          name="email"
          className="w-full border px-3 py-2 rounded-lg outline-none focus:ring focus:ring-blue-300"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
        />
        {email}
      </div>

      <div>
        <label className="block mb-1 font-medium">Address</label>
        <input
          name="Address"
          className="w-full border px-3 py-2 rounded-lg outline-none focus:ring focus:ring-blue-300"
          onChange={(e) => {
            setAddress(e.target.value);
          }}
          value={address}
        />
        {address}
      </div>

      {message && (
        <p
          className={
            message.includes("Failed") || message.includes("Please")
              ? "text-red-500"
              : "text-green-500"
          }
        >
          {message}
        </p>
      )}

      <Buttons
        variant="secondary"
        size="small"
        title={loading ? "Submitting" : "Submit"}
        disabled={loading}
      />
    </form>
  );
};

export default Form;
