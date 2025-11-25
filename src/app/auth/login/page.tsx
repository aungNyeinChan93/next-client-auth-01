"use client";

import React from "react";

const LoginPage = () => {
  return (
    <React.Fragment>
      <main>
        Login page
        <p>{localStorage.getItem("access_token") || null}</p>
      </main>
    </React.Fragment>
  );
};

export default LoginPage;
