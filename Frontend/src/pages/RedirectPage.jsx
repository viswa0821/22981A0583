import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function RedirectPage() {
  const { shortCode } = useParams();

  useEffect(() => {
    fetch(`http://20.244.56.144/url-shortener/${shortCode}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.longUrl) {
          window.location.href = data.longUrl;
        } else {
          alert("Invalid short code");
        }
      })
      .catch((err) => {
        console.error("Redirect error", err);
        alert("Something went wrong!");
      });
  }, [shortCode]);

  return <p>Redirecting...</p>;
}
