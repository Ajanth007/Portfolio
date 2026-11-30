import React, { useState } from "react";
import axios from "axios";

const ContactMe = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    agree: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /**
   * BACKEND LOGIC ANNOTATION
   * ------------------------
   * Frontend only collects & sends data via Axios.
   * All real work (validation, sanitization, email sending, DB)
   * happens on the Express backend.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      if (!formData.firstName || !formData.email || !formData.message) {
        throw new Error("Please fill in First Name, Email and Message");
      }

      if (!formData.agree) {
        throw new Error("Please agree to the privacy policy");
      }

      const response = await axios.post(
        "http://localhost:5000/api/contact", // change later for production
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }
      );

      if (response.status === 200) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
          agree: false,
        });
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full min-h-screen bg-[#f5f5f5] py-16 md:py-24 ">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          
          {/* ================= LEFT SIDE ================= */}
          <div className="lg:w-5/12 pt-2">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700">
              <span className="w-2 h-2 rounded-full bg-gray-800"></span>
              Contact
            </div>

            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
              Contact Me
            </h3>

            <p className="text-gray-600 leading-relaxed mb-12 max-w-md">
              Ready to Transform Your Ideas into Stunning Designs?
              Contact Me to Discuss Your Vision and Explore How We
              Can Bring Your Project to Life
            </p>

            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <a
                  href="mailto:aajanthh@gmail.com"
                  className="text-lg font-medium text-gray-900 hover:underline"
                >
                  aajanthh@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <a
                  href="tel:+919789573067"
                  className="text-lg font-medium text-gray-900 hover:underline"
                >
                  +91 9789573067
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Address</p>
                <p className="text-lg font-medium text-gray-900">
                  Tamil Nadu, India
                </p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE - FORM CARD ================= */}
          <div className="lg:w-7/12 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* First Name + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      First name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                                 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                                 placeholder:text-gray-400 transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Last name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                                 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                                 placeholder:text-gray-400 transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 
                               focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                               placeholder:text-gray-400 transition"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 
                               focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                               placeholder:text-gray-400 transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Leave us a message..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 
                               focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                               placeholder:text-gray-400 transition resize-none"
                  />
                </div>

                {/* Privacy Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    id="agree"
                    name="agree"
                    type="checkbox"
                    checked={formData.agree}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-gray-900 
                               focus:ring-gray-900 cursor-pointer"
                  />
                  <label htmlFor="agree" className="text-sm text-gray-600">
                    You agree to our friendly{" "}
                    <a href="/privacy" className="underline hover:text-gray-900">
                      privacy policy
                    </a>
                    .
                  </label>
                </div>

                {/* Status Messages */}
                {status === "success" && (
                  <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                {status === "error" && (
                  <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm">
                    {errorMessage}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 bg-gray-900 hover:bg-black text-white 
                             font-medium rounded-full transition disabled:opacity-60 
                             disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit <span className="text-lg">↗</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;