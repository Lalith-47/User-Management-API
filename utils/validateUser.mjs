export default function validateUser(data) {
  const errors = [];

  if (!data.name || typeof data.name !== "string") {
    errors.push("Invalid name");
  }

  if (!data.email || typeof data.email !== "string") {
    errors.push("Invalid email");
  }

  if (data.age !== undefined) {
    if (typeof data.age !== "number" || data.age < 0 || data.age > 100) {
      errors.push("Invalid age");
    }
  }

  return errors;
}
