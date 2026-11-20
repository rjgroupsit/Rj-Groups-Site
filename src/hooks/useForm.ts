"use client";

import {
  useCallback,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

// Validation function type.
export type FieldValidator<T> = (
  value: T[keyof T],
  values: T
) => string | undefined;

// Validation schema.
export type ValidationSchema<T> = Partial<
  Record<keyof T, FieldValidator<T>>
>;

// Hook configuration.
export interface UseFormOptions<T extends Record<string, unknown>> {
  initialValues: T;
  validators?: ValidationSchema<T>;
  onSubmit?: (values: T) => void | Promise<void>;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

// Hook return type.
export interface UseFormReturn<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
  handleChange: (
    event: ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => void;
  handleBlur: (
    event: ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => void;
  handleSubmit: (
    event: FormEvent<HTMLFormElement>
  ) => Promise<void>;
  validateField: (name: keyof T) => string | undefined;
  validateForm: () => boolean;
  setFieldValue: (name: keyof T, value: unknown) => void;
  setFieldError: (
    name: keyof T,
    error?: string
  ) => void;
  setValues: (values: T) => void;
  resetForm: () => void;
}

// Reusable useForm hook.
export default function useForm<
  T extends Record<string, unknown>
>({
  initialValues,
  validators = {},
  onSubmit,
  validateOnChange = true,
  validateOnBlur = true,
}: UseFormOptions<T>): UseFormReturn<T> {

  // Validate initial configuration.
  if (
    typeof initialValues !== "object" ||
    initialValues === null ||
    Array.isArray(initialValues)
  ) {
    throw new Error(
      "useForm: initialValues must be a valid object."
    );
  }

  if (
    typeof validateOnChange !== "boolean" ||
    typeof validateOnBlur !== "boolean"
  ) {
    throw new Error(
      "useForm: Validation options must be boolean values."
    );
  }

  if (
    typeof validators !== "object" ||
    validators === null ||
    Array.isArray(validators)
  ) {
    throw new Error(
      "useForm: validators must be an object."
    );
  }

  // Form states.
  const [values, setValuesState] = useState<T>(
    () => ({ ...initialValues })
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof T, string>>
  >({});

  const [touched, setTouched] = useState<
    Partial<Record<keyof T, boolean>>
  >({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate one field.
  const validateField = useCallback(
    (name: keyof T): string | undefined => {
      const validator = validators[name];

      if (validator === undefined) {
        return undefined;
      }

      if (typeof validator !== "function") {
        console.error(
          `useForm: Validator for "${String(name)}" must be a function.`
        );
        return "Invalid validation configuration.";
      }

      try {
        const result = validator(values[name], values);

        if (
          result !== undefined &&
          typeof result !== "string"
        ) {
          return "Invalid validation result.";
        }

        return result?.trim() || undefined;
      } catch (error) {
        console.error(
          `useForm: Validation failed for "${String(name)}":`,
          error
        );

        return "Unable to validate this field.";
      }
    },
    [validators, values]
  );

  // Validate all fields.
  const validateForm = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof T, string>> = {};

    (Object.keys(values) as Array<keyof T>).forEach(
      (name) => {
        const validator = validators[name];

        if (validator === undefined) {
          return;
        }

        if (typeof validator !== "function") {
          newErrors[name] = "Invalid validation configuration.";
          return;
        }

        try {
          const result = validator(values[name], values);

          if (typeof result === "string" && result.trim()) {
            newErrors[name] = result.trim();
          } else if (
            result !== undefined &&
            typeof result !== "string"
          ) {
            newErrors[name] = "Invalid validation result.";
          }
        } catch (error) {
          console.error(
            `useForm: Validation failed for "${String(name)}":`,
            error
          );

          newErrors[name] = "Unable to validate this field.";
        }
      }
    );

    setErrors(newErrors);

    setTouched((previous) => {
      const newTouched = { ...previous };

      (Object.keys(values) as Array<keyof T>).forEach(
        (name) => {
          newTouched[name] = true;
        }
      );

      return newTouched;
    });

    return Object.keys(newErrors).length === 0;
  }, [values, validators]);

  // Handle input changes.
  const handleChange = useCallback(
    (
      event: ChangeEvent<
        HTMLInputElement |
        HTMLTextAreaElement |
        HTMLSelectElement
      >
    ) => {
      const { name, value } = event.target;

      if (!name || !(name in values)) {
        console.error(
          `useForm: Unknown field name "${name}".`
        );
        return;
      }

      const target = event.target;

      const nextValue =
        target instanceof HTMLInputElement &&
        target.type === "checkbox"
          ? target.checked
          : target instanceof HTMLInputElement &&
              target.type === "number"
            ? target.value === ""
              ? ""
              : target.valueAsNumber
            : value;

      const fieldName = name as keyof T;

      const nextValues = {
        ...values,
        [fieldName]: nextValue,
      } as T;

      setValuesState(nextValues);

      if (validateOnChange) {
        const validator = validators[fieldName];

        if (typeof validator === "function") {
          try {
            const result = validator(
              nextValues[fieldName],
              nextValues
            );

            setErrors((previous) => {
              const updated = { ...previous };

              if (
                typeof result === "string" &&
                result.trim()
              ) {
                updated[fieldName] = result.trim();
              } else {
                delete updated[fieldName];
              }

              return updated;
            });
          } catch {
            setErrors((previous) => ({
              ...previous,
              [fieldName]: "Unable to validate this field.",
            }));
          }
        }
      }
    },
    [values, validators, validateOnChange]
  );

  // Handle field blur.
  const handleBlur = useCallback(
    (
      event: ChangeEvent<
        HTMLInputElement |
        HTMLTextAreaElement |
        HTMLSelectElement
      >
    ) => {
      const name = event.target.name as keyof T;

      if (!(name in values)) {
        return;
      }

      setTouched((previous) => ({
        ...previous,
        [name]: true,
      }));

      if (validateOnBlur) {
        const error = validateField(name);

        setErrors((previous) => {
          const updated = { ...previous };

          if (error) {
            updated[name] = error;
          } else {
            delete updated[name];
          }

          return updated;
        });
      }
    },
    [values, validateOnBlur, validateField]
  );

  // Set individual field value.
  const setFieldValue = useCallback(
    (name: keyof T, value: unknown) => {
      if (!(name in values)) {
        console.error(
          `useForm: Unknown field "${String(name)}".`
        );
        return;
      }

      const nextValues = {
        ...values,
        [name]: value,
      } as T;

      setValuesState(nextValues);

      if (validateOnChange) {
        const validator = validators[name];

        if (typeof validator === "function") {
          try {
            const result = validator(
              nextValues[name],
              nextValues
            );

            setErrors((previous) => {
              const updated = { ...previous };

              if (
                typeof result === "string" &&
                result.trim()
              ) {
                updated[name] = result.trim();
              } else {
                delete updated[name];
              }

              return updated;
            });
          } catch {
            setErrors((previous) => ({
              ...previous,
              [name]: "Unable to validate this field.",
            }));
          }
        }
      }
    },
    [values, validators, validateOnChange]
  );

  // Set individual field error.
  const setFieldError = useCallback(
    (name: keyof T, error?: string) => {
      if (!(name in values)) {
        console.error(
          `useForm: Unknown field "${String(name)}".`
        );
        return;
      }

      if (
        error !== undefined &&
        typeof error !== "string"
      ) {
        console.error(
          "useForm: Field error must be a string."
        );
        return;
      }

      setErrors((previous) => {
        const updated = { ...previous };

        if (error?.trim()) {
          updated[name] = error.trim();
        } else {
          delete updated[name];
        }

        return updated;
      });
    },
    [values]
  );

  // Replace all form values.
  const setValues = useCallback(
    (nextValues: T) => {
      if (
        typeof nextValues !== "object" ||
        nextValues === null ||
        Array.isArray(nextValues)
      ) {
        console.error(
          "useForm: setValues requires a valid object."
        );
        return;
      }

      setValuesState({ ...nextValues });
    },
    []
  );

  // Reset form.
  const resetForm = useCallback(() => {
    setValuesState({ ...initialValues });
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  // Submit form.
  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (isSubmitting) {
        return;
      }

      const isFormValid = validateForm();

      if (!isFormValid) {
        return;
      }

      if (!onSubmit) {
        console.warn(
          "useForm: No onSubmit callback was provided."
        );
        return;
      }

      setIsSubmitting(true);

      try {
        await onSubmit(values);
      } catch (error) {
        console.error(
          "useForm: Form submission failed:",
          error
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting, validateForm, onSubmit, values]
  );

  // Determine overall validity.
  const isValid = Object.keys(errors).length === 0;

  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    validateField,
    validateForm,
    setFieldValue,
    setFieldError,
    setValues,
    resetForm,
  };
}