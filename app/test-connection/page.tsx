
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function TestConnection() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    async function testConnection() {
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.getSession();

        if (error) {
          setStatus("Connection failed: " + error.message);
        } else {
          setStatus("Connected to Supabase successfully!");
        }
      } catch (err) {
        setStatus("Error connecting. Check your environment settings.");
      }
    }

    testConnection();
  }, []);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>USIU Off-Campus Guide</h1>
      <h2>Backend Connection Test</h2>
      <p>{status}</p>
    </main>
  );
}
