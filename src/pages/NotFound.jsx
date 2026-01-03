import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
    <h1 className="text-5xl font-bold mb-6">404</h1>
    <h2 className="text-2xl mb-4">Page Not Found</h2>
    <p className="mb-6 text-gray-500">
      Sorry, the page you are looking for does not exist.<br />
      <Link to="/" className="text-indigo-600 hover:underline">Go to Homepage</Link>
    </p>
  </div>
);

export default NotFound;

