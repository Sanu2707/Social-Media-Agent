import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    location.state?.from?.pathname || "/";

  const { login } = useAuth();

  const [form, setForm] = useState({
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
      await login(form);

      navigate(from, { replace: true });
    } catch (err) {
      toast.error("Invalid email or password");
    }
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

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
            className="w-full bg-blue-600 text-white p-3 rounded"
          >
            Login
          </button>

        </form>

        <p className="mt-4">
          Don't have an account?{" "}
          <Link
            className="text-blue-600"
            to="/register"
          >
            Register
          </Link>
        </p>

      </div>
    </Layout>
  );
}

export default Login;