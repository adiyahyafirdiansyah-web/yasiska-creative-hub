import { useId, type ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({
  action,
  description,
  title,
}: EmptyStateProps) {
  const titleId = useId();

  return (
    <section className="ui-feedback" aria-labelledby={titleId}>
      <h2 className="ui-feedback__title" id={titleId}>
        {title}
      </h2>
      {description && (
        <p className="ui-feedback__description">{description}</p>
      )}
      {action}
    </section>
  );
}

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Loading" }: LoadingStateProps) {
  return (
    <div aria-live="polite" className="ui-loading" role="status">
      <span aria-hidden="true" className="ui-loading__spinner" />
      <span>{label}</span>
    </div>
  );
}

type ErrorStateProps = {
  title?: string;
  message: string;
  action?: ReactNode;
};

export function ErrorState({
  action,
  message,
  title = "Something went wrong",
}: ErrorStateProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="ui-feedback ui-feedback--error" role="alert">
      <h2 className="ui-feedback__title" id={titleId}>
        {title}
      </h2>
      <p className="ui-feedback__description">{message}</p>
      {action}
    </section>
  );
}
