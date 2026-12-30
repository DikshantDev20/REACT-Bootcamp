"use client";

import { useEffect } from "react";

type PersistSessionEmailProps = {
  email?: string | null;
};

export function PersistSessionEmail({ email }: PersistSessionEmailProps) {
  useEffect(() => {
    if (email) {
      sessionStorage.setItem("userEmail", email);
    }
  }, [email]);

  return null;
}
