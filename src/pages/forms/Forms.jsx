import { useState } from "react";
import InputField from "../../components/input-field/InputField";
import Button from "../../components/custom-button/Button";

const Forms = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleForm = (e) => {
    e.preventDefault();
    if (!name || name.trim() === "") {
      alert("please Enter Your Name");
      return;
    }
    if (!email.includes("@")) {
      alert("Please Enter Valid Email");
      return;
    }
    if (password.length < 8) {
      alert("Password must be atleast 8 characters long");
      return;
    }
    setSubmitted({ name, email, password });
    alert(`Welcome ${name}`);
    console.log("Form data:", { name, email, password });
    // reset inputs
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div>
      <form
        onSubmit={handleForm}
        className="max-w-2xl mx-auto grid md:grid-cols-3 grid-cols-1 gap-5 bg-gradient-to-br from-yellow-400 to-80% p-6 rounded-2xl"
      >
        {/* <label className="block mb-2 font-medium">Name:</label>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded-md mb-4 w-full"
        /> */}
        <InputField
          label="Full Name"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <InputField
          label="Email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          placeholder="Enter your Passwodd"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
        />

        <div>
          <Button title="Submit" type="submit" />
        </div>
      </form>

      {submitted && (
        <div className="bg-gradient-to-br from-purple-600 to-80% w-fit mx-auto rounded-2xl">
          <h2 className="text-lg font-semibold text-center mt-5 p-3  ">
            Hello {submitted.name}, your Email is {submitted.email}
          </h2>
        </div>
      )}
    </div>
  );
};

export default Forms;
