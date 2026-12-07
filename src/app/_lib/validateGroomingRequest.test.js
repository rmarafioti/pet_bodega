// Tests the grooming form's field checks: every required field, the email and phone, the three
// lists, and a complete request with its optional fields blank.
import { describe, expect, it } from "vitest";

import { hasErrors } from "./checkField";
import { validateGroomingRequest } from "./validateGroomingRequest";

const VALID_REQUEST = {
  name: "Rich Owner",
  dogName: "Lexi",
  email: "lexi@example.com",
  phone: "847-222-8005",
  breed: "German Shepherd",
  age: "2–10",
  weight: "Large (41-75 lbs)",
  lastGroomDate: "",
  frequency: "6 weeks",
  message: "",
};

describe("validateGroomingRequest", () => {
  it("finds no errors in a complete request with the optional fields blank", () => {
    const errors = validateGroomingRequest(VALID_REQUEST);

    expect(hasErrors(errors)).toBe(false);
  });

  it("flags every required field of an empty request, and neither optional one", () => {
    const errors = validateGroomingRequest({});

    expect(errors).toEqual({
      name: "*Please enter your name",
      dogName: "*Please enter your dog's name",
      email: "*Please enter your email",
      phone: "*Please enter your phone number as XXX-XXX-XXXX",
      breed: "*Please enter your dog's breed",
      age: "*Please select your dog's age",
      weight: "*Please select your dog's weight",
      lastGroomDate: "",
      frequency: "*Please select how often you'd like a groom",
      message: "",
    });
  });

  it("flags a bad email and a bad phone number", () => {
    const errors = validateGroomingRequest({
      ...VALID_REQUEST,
      email: "lexi@example",
      phone: "222-8005",
    });

    expect(errors.email).toBe("*Please enter your email");
    expect(errors.phone).toBe(
      "*Please enter your phone number as XXX-XXX-XXXX",
    );
  });

  it("flags an age, weight or frequency that isn't one of its options", () => {
    const errors = validateGroomingRequest({
      ...VALID_REQUEST,
      age: "3",
      weight: "40 lbs",
      frequency: "every day",
    });

    expect(errors.age).toBe("*Please select your dog's age");
    expect(errors.weight).toBe("*Please select your dog's weight");
    expect(errors.frequency).toBe(
      "*Please select how often you'd like a groom",
    );
  });

  it("accepts a breed that isn't on the suggestion list", () => {
    const errors = validateGroomingRequest({
      ...VALID_REQUEST,
      breed: "Shepherd and Lab mix",
    });

    expect(errors.breed).toBe("");
  });
});
