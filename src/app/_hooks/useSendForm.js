// A form that sends through the CMS (the contact form and the grooming form). Holds the field
// values and messages, checks the fields in the browser, then sends the form through the
// sendContactMessage server action. A field the server or the CMS refuses gets its message under
// it; otherwise the dialog opens to say the message was sent or failed.
"use client";

import { useRef, useState } from "react";

import { hasErrors } from "@/app/_lib/checkField";
import { sendContactMessage } from "@/app/_lib/sendContactMessage";

export function useSendForm(emptyValues, validate) {
  const formRef = useRef(null);
  const dialogRef = useRef(null);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  // null before any send, then "success" or "error" for the last send.
  const [status, setStatus] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    if (hasErrors(fieldErrors)) return;

    setIsLoading(true);
    // The FormData also carries the form's kind and the honeypot, which aren't in `values`.
    let result;
    try {
      result = await sendContactMessage(new FormData(formRef.current));
    } catch {
      result = { isSent: false };
    }
    setIsLoading(false);

    if (result.fields) {
      setErrors(result.fields);
      return;
    }
    if (result.isSent) {
      setStatus("success");
      setValues(emptyValues);
    } else {
      setStatus("error");
    }
    dialogRef.current.showModal();
  }

  return {
    formRef,
    dialogRef,
    values,
    errors,
    isLoading,
    status,
    handleChange,
    handleSubmit,
  };
}
