import styled from "styled-components";
import emailjs from "@emailjs/browser";

export const FormContainer = styled.div`
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  background: rgb(19, 16, 51);
  border-radius: 15px;
`;

export const FormTitle = styled.h2`
  text-align: center;
  color: rgb(255, 255, 255);
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
`;

export const Input = styled.input`
  padding: 12px;
  margin-bottom: 15px;
`;

export const TextArea = styled.textarea`
  padding: 12px;
  margin-bottom: 15px;
`;

export const Button = styled.button`
  padding: 12px;
  background: rgb(28, 62, 230);
  color: white;
  border: none;
  cursor: pointer;
`;

export const ErrorText = styled.p`
  color: red;
  font-size: 14px;
`;