export function validateProfile(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (name.length < 2 || name.length > 50) {
    errors.name = "Name must be between 2 and 50 characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (!/^\+?[0-9][0-9\s().-]{6,14}$/.test(phone)) {
    errors.phone =
      "Enter 7 to 15 digits; +, spaces, dots, dashes and parentheses are allowed.";
  }

  return errors;
}

export function isValid(errors) {
  return Object.keys(errors).length === 0;
}
