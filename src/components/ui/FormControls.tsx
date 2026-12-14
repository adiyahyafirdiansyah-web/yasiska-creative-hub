import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

type FieldProps = {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
};

type ControlFieldProps = FieldProps & {
  children: ReactNode;
  id: string;
};

function ControlField({
  children,
  error,
  hint,
  id,
  label,
  required,
}: ControlFieldProps) {
  const message = error ?? hint;
  const messageId = message ? `${id}-message` : undefined;

  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className="ui-field__required">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {message && (
        <span
          className={`ui-field__message${error ? " ui-field__message--error" : ""}`}
          id={messageId}
        >
          {message}
        </span>
      )}
    </div>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> &
  FieldProps;

export function Input({
  error,
  hint,
  id,
  label,
  required,
  ...props
}: InputProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = error || hint ? `${controlId}-message` : undefined;

  return (
    <ControlField
      error={error}
      hint={hint}
      id={controlId}
      label={label}
      required={required}
    >
      <input
        {...props}
        aria-describedby={messageId}
        aria-invalid={error ? true : undefined}
        className={`ui-field__control ${props.className ?? ""}`.trim()}
        id={controlId}
        required={required}
      />
    </ControlField>
  );
}

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> &
  FieldProps;

export function Textarea({
  error,
  hint,
  id,
  label,
  required,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = error || hint ? `${controlId}-message` : undefined;

  return (
    <ControlField
      error={error}
      hint={hint}
      id={controlId}
      label={label}
      required={required}
    >
      <textarea
        {...props}
        aria-describedby={messageId}
        aria-invalid={error ? true : undefined}
        className={`ui-field__control ui-field__control--textarea ${props.className ?? ""}`.trim()}
        id={controlId}
        required={required}
      />
    </ControlField>
  );
}

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> &
  FieldProps;

export function Select({
  children,
  error,
  hint,
  id,
  label,
  required,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = error || hint ? `${controlId}-message` : undefined;

  return (
    <ControlField
      error={error}
      hint={hint}
      id={controlId}
      label={label}
      required={required}
    >
      <select
        {...props}
        aria-describedby={messageId}
        aria-invalid={error ? true : undefined}
        className={`ui-field__control ${props.className ?? ""}`.trim()}
        id={controlId}
        required={required}
      >
        {children}
      </select>
    </ControlField>
  );
}
