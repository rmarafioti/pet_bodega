// Checks the grooming form's fields. Required: the owner's name, the dog's name, an email, a phone
// number, the breed, and an age, weight and frequency from their lists. The last groom date and
// the additional info are optional. Returns each field's message, "" when the field is fine.
import { AGES, FREQUENCIES, WEIGHTS } from "@/app/_data/grooming";

import {
  EXTRA_MAX,
  MESSAGE_MAX,
  NAME_MAX,
  checkChoice,
  checkText,
} from "./checkField";
import { isEmail } from "./isEmail";
import { isPhone } from "./isPhone";

export function validateGroomingRequest(values) {
  return {
    name: checkText(values.name, {
      isRequired: true,
      max: NAME_MAX,
      missing: "*Please enter your name",
    }),
    dogName: checkText(values.dogName, {
      isRequired: true,
      max: EXTRA_MAX,
      missing: "*Please enter your dog's name",
    }),
    email: isEmail(values.email) ? "" : "*Please enter your email",
    phone: isPhone(values.phone)
      ? ""
      : "*Please enter your phone number as XXX-XXX-XXXX",
    breed: checkText(values.breed, {
      isRequired: true,
      max: EXTRA_MAX,
      missing: "*Please enter your dog's breed",
    }),
    age: checkChoice(values.age, AGES, "*Please select your dog's age"),
    weight: checkChoice(
      values.weight,
      WEIGHTS,
      "*Please select your dog's weight",
    ),
    lastGroomDate: checkText(values.lastGroomDate, {
      isRequired: false,
      max: EXTRA_MAX,
    }),
    frequency: checkChoice(
      values.frequency,
      FREQUENCIES,
      "*Please select how often you'd like a groom",
    ),
    message: checkText(values.message, {
      isRequired: false,
      max: MESSAGE_MAX,
    }),
  };
}
