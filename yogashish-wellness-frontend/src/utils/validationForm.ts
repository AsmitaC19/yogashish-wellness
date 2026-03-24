interface FormValues {
  name: string;
  email: string;
  password: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

export const validationForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  const nameRegex = /^[A-Za-z][A-Za-z\s]*$/;
  const emailRegex = /^[A-Za-z][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.name = "Name is required";
  } else if (trimmedName.length < 3) {
    errors.name = "Name must be at least 3 characters";
  } else if (trimmedName.length > 50) {
    errors.name = "Name must not exceed 50 characters";
  } else if (!nameRegex.test(trimmedName)) {
    errors.name =
      "Name must start with a letter and contain only letters & spaces";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Email must be valid (example: john123@example.com)";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (!passwordRegex.test(values.password)) {
    errors.password =
      "Password must be 8+ chars with uppercase, lowercase, number & special character";
  }

  return errors;
};
