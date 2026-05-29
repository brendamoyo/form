import React, { useState } from "react";
import {
  FormContainer,
  FormTitle,
  StyledForm,
  Input,
  TextArea,
  Button,
  ErrorText,
} from "../styles/ContactForm.styles";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    error: null,
  });

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Name is required";

    if (!formData.surname.trim())
      newErrors.surname = "Surname is required";

    if (!formData.phone.trim())
      newErrors.phone = "Phone number is required";

    if (!formData.email.trim())
      newErrors.email = "Email is required";

    if (!formData.message.trim())
      newErrors.message = "Message is required";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear error while typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus({
      submitting: true,
      success: null,
      error: null,
    });

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            access_key: "ba968b45-f7c8-4ff0-bab9-6a8a1f39f98d",

            name: `${formData.name} ${formData.surname}`,
            phone: formData.phone,
            email: formData.email,
            message: formData.message,
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus({
          submitting: false,
          success: "Message sent successfully!",
          error: null,
        });

        
        setFormData({
          name: "",
          surname: "",
          phone: "",
          email: "",
          message: "",
        });
      } else {
        setStatus({
          submitting: false,
          success: null,
          error: "Submission failed. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        submitting: false,
        success: null,
        error: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <FormContainer>
      <FormTitle>Contact Us</FormTitle>

      <StyledForm onSubmit={handleSubmit}>
        <Input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && (
          <ErrorText>{errors.name}</ErrorText>
        )}

        <Input
          type="text"
          name="surname"
          placeholder="Surname"
          value={formData.surname}
          onChange={handleChange}
        />
        {errors.surname && (
          <ErrorText>{errors.surname}</ErrorText>
        )}

        <Input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && (
          <ErrorText>{errors.phone}</ErrorText>
        )}

        <Input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && (
          <ErrorText>{errors.email}</ErrorText>
        )}

        <TextArea
          name="message"
          placeholder="Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && (
          <ErrorText>{errors.message}</ErrorText>
        )}

        {status.success && (
          <p style={{ color: "green" }}>
            {status.success}
          </p>
        )}

        {status.error && (
          <p style={{ color: "red" }}>
            {status.error}
          </p>
        )}

        <Button
          type="submit"
          disabled={status.submitting}
        >
          {status.submitting
            ? "Sending..."
            : "Submit"}
        </Button>
      </StyledForm>
    </FormContainer>
  );
};

export default ContactForm;