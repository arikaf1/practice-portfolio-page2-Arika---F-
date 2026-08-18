import { useState } from "react";
import "./App.css";

const FEEDBACK_LIMIT = 200;

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const [submitted, setSubmitted] = useState(false);

const handleChange = (e) => {
    const { name, value } = e.target;

    // enforce the 200-character limit on feedback as the user types
    if (name === "feedback" && value.length > FEEDBACK_LIMIT) return;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
