"use client";

import React, { useState } from "react";

import { Button } from "../Button.tsx";
import { Input } from "../Input.tsx";

export function NewsletterRegistration() {
  // "ganz  normales" Formular
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"Subscribed!" | null>(null);

  const handleEmailChange = (e: string) => {
    setStatus(null);
    setEmail(e);
  };

  const handleSubscribe = () => {
    // todo
  };

  const saveDisabled = email.length < 1;

  return (
    <div className={"font-barlow flex items-center space-x-4 ps-2 pe-2"}>
      <div>Don't miss new recipes. Subscribe to newsletter</div>
      <div className={"max-w-64"}>
        <Input
          value={email}
          onChange={(e) => handleEmailChange(e.target.value)}
          placeholder={"E-Mail"}
        />
      </div>
      <div>
        <Button disabled={saveDisabled} checked={status === "Subscribed!"}>
          <button onClick={handleSubscribe}>Subscribe</button>
        </Button>
      </div>
      <div>{status === "Subscribed!" && "Subscribed!"}</div>
    </div>
  );
}
