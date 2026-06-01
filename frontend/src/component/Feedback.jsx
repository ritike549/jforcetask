import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import { useNavigate } from "react-router-dom";

const Feedback = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("add");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [userFeedback, setUserFeedback] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const initialValues = {
    feedback: "",
  };

  const validationSchema = Yup.object({
    feedback: Yup.string()
      .required("Feedback is required")
      .min(10, "Feedback must be at least 10 characters"),
  });

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  React.useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const fetchUserFeedback = async () => {
    if (!userId) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/feedback`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = await response.json();
      if (result.success) {
        const userFeedbacks = result.data.filter(
          (fb) => fb.userId === userId
        );
        setUserFeedback(userFeedbacks);
      }
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  React.useEffect(() => {
    if (activeTab === "edit") {
      fetchUserFeedback();
    }
  }, [activeTab]);

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const response = await fetch("http://localhost:8000/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          feedback: values.feedback,
          userId: userId,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMsg("Feedback submitted successfully!");
        resetForm();
        setTimeout(() => setSuccessMsg(""), 3000);
      } else {
        setErrorMsg(result.message || "Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMsg("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!editText.trim()) {
      setErrorMsg("Please enter feedback text");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch(
        `http://localhost:8000/api/feedback/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ feedback: editText }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setSuccessMsg("Feedback updated successfully!");
        setEditingId(null);
        setEditText("");
        fetchUserFeedback();
        setTimeout(() => setSuccessMsg(""), 3000);
      } else {
        setErrorMsg(result.message || "Failed to update feedback");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMsg("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      try {
        const response = await fetch(`http://localhost:8000/api/feedback/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (result.success) {
          setSuccessMsg("Feedback deleted successfully!");
          fetchUserFeedback();
          setTimeout(() => setSuccessMsg(""), 3000);
        } else {
          setErrorMsg(result.message || "Failed to delete feedback");
        }
      } catch (error) {
        console.error("Error:", error);
        setErrorMsg("An error occurred. Please try again.");
      }
    }
  };

  const startEdit = (feedback) => {
    setEditingId(feedback._id);
    setEditText(feedback.feedback);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-8">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          Feedback
        </h2>

        {errorMsg && (
          <div className="bg-red-100 border  px-4 py-3 rounded mb-4">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {successMsg}
          </div>
        )}

       
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("add")}
            className={`flex-1 py-2 rounded border font-medium transition ${
              activeTab === "add"
                ? "border-black border-2"
                : "border-gray-300"
            }`}
          >
            Add Feedback
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            className={`flex-1 py-2 rounded border font-medium transition ${
              activeTab === "edit"
                ? "border-black border-2"
                : "border-gray-300"
            }`}
          >
            My Feedback
          </button>
        </div>

        {activeTab === "add" && (
          <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="space-y-4">
            <div>
              <label className="block mb-2 text-lg">
                Your Feedback:
              </label>

              <Field
                as="textarea"
                name="feedback"
                rows="5"
                placeholder="Write your feedback here..."
                className="w-full border border-gray-300 rounded-md p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="feedback"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-800 text-white hover:bg-gray-900 py-3 rounded-md text-lg font-medium disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </Form>
        </Formik>
        )}

        {activeTab === "edit" && (
          <div>
            {userFeedback.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No feedback submitted yet.
              </p>
            ) : (
              <div className="space-y-4">
                {userFeedback.map((fb) => (
                  <div
                    key={fb._id}
                    className="border border-gray-300 rounded-md p-4 bg-gray-50"
                  >
                    {editingId === fb._id ? (
                      <div className="space-y-3">
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          rows="4"
                          className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleUpdate}
                            disabled={loading}
                            className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
                          >
                            {loading ? "Saving..." : "Save"}
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="flex-1 bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-700 mb-3">{fb.feedback}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(fb)}
                            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(fb._id)}
                            className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedback;