import React, { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Editor } from "@tinymce/tinymce-react";

const EmailSender = () => {
  const [emailData, setEmailData] = useState({
    to: "",
    subject: "",
    message: "",
  });

  const editorRef = useRef(null);

  function handleFieldChange(event, name) {
    setEmailData({
      ...emailData,
      [name]: event.target.value,
    });
  }

  // Dummy API
  async function sendEmail(data) {
    return new Promise((resolve) => {
      setTimeout(() => resolve("ok"), 1000);
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Editor content fetch
    const messageContent = editorRef.current.getContent();

    if (!emailData.to || !emailData.subject || !messageContent) {
      toast.error("⚠️ All fields are required!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailData.to)) {
      toast.error("❌ Please enter a valid email address");
      return;
    }

    try {
      await sendEmail({
        ...emailData,
        message: messageContent,
      });

      toast.success("✅ Email sent successfully!");

      setEmailData({
        to: "",
        subject: "",
        message: "",
      });

      editorRef.current.setContent(""); // clear editor
    } catch (error) {
      toast.error("❌ Failed to send email");
    }
  }

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="w-full max-w-md p-6 rounded-lg border shadow bg-white">
        <h1 className="text-3xl font-semibold mb-2">Email Sender</h1>
        <p className="mb-4 text-gray-600">Send email to your fav person 💌</p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <input
            type="email"
            value={emailData.to}
            onChange={(e) => handleFieldChange(e, "to")}
            placeholder="example@gmail.com"
            className="w-full p-2 border rounded mb-3"
          />

          {/* Subject */}
          <input
            type="text"
            value={emailData.subject}
            onChange={(e) => handleFieldChange(e, "subject")}
            placeholder="Subject"
            className="w-full p-2 border rounded mb-3"
          />

          {/* TinyMCE Editor */}
          <Editor
            apiKey="u41fnaytqcvq0nosomctd2xpg3of7nv82hwqghd9llc68e6f"
            onInit={(evt, editor) => (editorRef.current = editor)}
            initialValue=""
            init={{
              height: 250,
              menubar: false,
              plugins: "lists link emoticons",
              toolbar:
                "undo redo | bold italic | bullist numlist | link emoticons",
            }}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded mt-4 hover:bg-blue-700"
          >
            Send Email
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmailSender;
