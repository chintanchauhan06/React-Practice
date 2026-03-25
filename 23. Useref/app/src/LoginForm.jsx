import React, { useRef } from "react";

const LoginForm = () => {

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (!email) {
      emailRef.current.focus();
      return;
    }

    if (!password) {
      passwordRef.current.focus();
      return;
    }

    console.log(email, password);
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Enter Email"
        ref={emailRef}
      />

      <input
        type="password"
        placeholder="Enter Password"
        ref={passwordRef}
      />

      <button type="submit">
        Login
      </button>

    </form>
  );
};

export default LoginForm;