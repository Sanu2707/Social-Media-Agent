import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import { registerUser } from "../services/authService";
import toast from "react-hot-toast";
function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);

      navigate("/login");
    } catch (err) {
      toast.error("Registration failed");
    }
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Register
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full border rounded p-3"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded p-3"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border rounded p-3"
            value={form.password}
            onChange={handleChange}
          />

          <button
            className="w-full bg-green-600 text-white p-3 rounded"
          >
            Register
          </button>

        </form>

        <p className="mt-4">
          Already have an account?{" "}
          <Link
            className="text-blue-600"
            to="/login"
          >
            Login
          </Link>
        </p>

      </div>
    </Layout>
  );
}

export default Register;