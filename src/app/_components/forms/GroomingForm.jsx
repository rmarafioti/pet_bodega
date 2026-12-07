// The home page's grooming form ("Let's get grooming!"), which "book grooming" in the navbar
// scrolls to. The owner's and dog's names, email, phone, breed (suggested from a list, any breed
// accepted), age, weight, last groom date, preferred frequency and additional info. Checks the
// fields in the browser, sends them through the CMS (useSendForm → the sendContactMessage server
// action), then shows a dialog saying the request was sent or failed. A field's message shows
// under it.
"use client";

import FieldError from "@/app/_components/forms/FieldError";
import Honeypot from "@/app/_components/forms/Honeypot";
import SentDialog from "@/app/_components/forms/SentDialog";
import { AGES, BREEDS, FREQUENCIES, WEIGHTS } from "@/app/_data/grooming";
import { useSendForm } from "@/app/_hooks/useSendForm";
import { validateGroomingRequest } from "@/app/_lib/validateGroomingRequest";

import form from "@/app/_styling/contact_form.module.css";
import styles from "@/app/_styling/grooming_form.module.css";

const EMPTY_REQUEST = {
  name: "",
  dogName: "",
  email: "",
  phone: "",
  breed: "",
  age: "",
  weight: "",
  lastGroomDate: "",
  frequency: "",
  message: "",
};

// A labelled field in one of the form's rows, with its message under it.
function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label className={form.label} htmlFor={id}>
        {label}
      </label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

// A required select: a blank first option, then the list.
function Choice({ id, name, value, options, placeholder, error, onChange }) {
  return (
    <select
      className={form.name}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      aria-invalid={Boolean(error)}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export default function GroomingForm() {
  const {
    formRef,
    dialogRef,
    values,
    errors,
    isLoading,
    status,
    handleChange,
    handleSubmit,
  } = useSendForm(EMPTY_REQUEST, validateGroomingRequest);

  // The props every text field shares, by field name.
  function textProps(name) {
    return {
      id: `grooming_${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      "aria-invalid": Boolean(errors[name]),
    };
  }

  return (
    <article className={styles.grooming_form_container} id="book_grooming">
      <h3 className={form.header}>Let&apos;s get grooming!</h3>
      <p className={styles.intro}>
        But first we need some info about you and your doggo. We will respond as
        soon as we can with availability. Please note that we can only groom
        dogs that have an up-to-date rabies vaccine. Proof will be required!
      </p>
      <form ref={formRef} onSubmit={handleSubmit}>
        <input type="hidden" name="form" value="grooming" />
        <Honeypot />
        <div className={styles.row}>
          <Field id="grooming_name" label="Owner name*" error={errors.name}>
            <input className={form.name} type="text" {...textProps("name")} />
          </Field>
          <Field id="grooming_dogName" label="Dog Name*" error={errors.dogName}>
            <input
              className={form.name}
              type="text"
              {...textProps("dogName")}
            />
          </Field>
        </div>
        <div className={styles.row}>
          <Field id="grooming_email" label="Email*" error={errors.email}>
            <input
              className={form.email}
              type="email"
              {...textProps("email")}
            />
          </Field>
          <Field id="grooming_phone" label="Phone Number*" error={errors.phone}>
            <input
              className={form.name}
              type="tel"
              placeholder="XXX-XXX-XXXX"
              autoComplete="tel-national"
              {...textProps("phone")}
            />
          </Field>
        </div>
        <div className={styles.row}>
          <Field id="grooming_breed" label="Breed*" error={errors.breed}>
            <input
              className={form.name}
              type="text"
              list="grooming_breeds"
              {...textProps("breed")}
            />
            <datalist id="grooming_breeds">
              {BREEDS.map((breed) => (
                <option key={breed} value={breed} />
              ))}
            </datalist>
          </Field>
          <Field id="grooming_age" label="Age*" error={errors.age}>
            <Choice
              id="grooming_age"
              name="age"
              value={values.age}
              options={AGES}
              placeholder="Select"
              error={errors.age}
              onChange={handleChange}
            />
          </Field>
          <Field
            id="grooming_weight"
            label="Weight (lbs)*"
            error={errors.weight}
          >
            <Choice
              id="grooming_weight"
              name="weight"
              value={values.weight}
              options={WEIGHTS}
              placeholder="Select"
              error={errors.weight}
              onChange={handleChange}
            />
          </Field>
        </div>
        <div className={styles.row}>
          <Field
            id="grooming_lastGroomDate"
            label="Last Groom Date"
            error={errors.lastGroomDate}
          >
            <input
              className={form.name}
              type="date"
              {...textProps("lastGroomDate")}
            />
          </Field>
          <Field
            id="grooming_frequency"
            label="Preferred Frequency*"
            error={errors.frequency}
          >
            <Choice
              id="grooming_frequency"
              name="frequency"
              value={values.frequency}
              options={FREQUENCIES}
              placeholder="Select"
              error={errors.frequency}
              onChange={handleChange}
            />
          </Field>
        </div>
        <Field
          id="grooming_message"
          label="Additional Info"
          error={errors.message}
        >
          <textarea className={form.message} {...textProps("message")} />
        </Field>
        <p className={form.required}>*Required fields</p>
        <input
          className={form.send}
          type="submit"
          value={isLoading ? "Sending..." : "Send"}
          disabled={isLoading}
        />
        {status === "error" && (
          <p className={form.required_error}>
            *Request failed to send. Please try again
          </p>
        )}
      </form>
      <SentDialog dialogRef={dialogRef} isSent={status === "success"} />
    </article>
  );
}
