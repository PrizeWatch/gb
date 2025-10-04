
import React from 'react';

export default function Layout({ children }) {
  return (
    <>
      <style>
        {`
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
            body, h1, h2, h3, h4, h5, h6, p, button, a, span, div {
                font-family: 'Poppins', sans-serif !important;
            }
        `}
      </style>
      <main>{children}</main>
    </>
  );
}
