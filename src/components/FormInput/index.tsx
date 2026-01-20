import React, { useState, forwardRef } from 'react';
import clsx from 'clsx';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

import classes from './styles.module.scss';

export interface FormInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  labelAction?: {
    text: string;
    onClick?: () => void;
    href?: string;
  };
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'url';
  error?: string;
  hint?: string;
  badge?: string;
  showPasswordToggle?: boolean;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      labelAction,
      type = 'text',
      error,
      hint,
      badge,
      showPasswordToggle = true,
      className,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPasswordType = type === 'password';
    const inputType = isPasswordType && showPassword ? 'text' : type;

    const fieldClasses = clsx(
      classes['form-input__field'],
      isPasswordType &&
        showPasswordToggle &&
        classes['form-input__field--with-action'],
      error && classes['form-input__field--error']
    );

    return (
      <div
        className={clsx(classes['form-input'], className)}
      >
        {(label || labelAction) && (
          <div className={classes['form-input__label']}>
            {label && (
              <span className={classes['form-input__label-text']}>
                {label}
              </span>
            )}

            {labelAction &&
              (labelAction.href ? (
                <a
                  href={labelAction.href}
                  className={classes['form-input__label-action']}
                >
                  {labelAction.text}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={labelAction.onClick}
                  className={classes['form-input__label-action']}
                >
                  {labelAction.text}
                </button>
              ))}
          </div>
        )}

        <div className={classes['form-input__wrapper']}>
          <input
            ref={ref}
            type={inputType}
            className={fieldClasses}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? `${props.id}-error`
                : hint
                ? `${props.id}-hint`
                : undefined
            }
            {...props}
          />

          {isPasswordType && showPasswordToggle && (
            <button
              type="button"
              className={classes['form-input__action']}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          )}

          {badge && (
            <span className={classes['form-input__badge']}>{badge}</span>
          )}
        </div>

        {error && (
          <div
            className={classes['form-input__error']}
            id={`${props.id}-error`}
            role="alert"
          >
            <span className={classes['form-input__error-icon']}>
              <AlertCircle />
            </span>
            <span className={classes['form-input__error-text']}>
              {error}
            </span>
          </div>
        )}

        {hint && !error && (
          <p
            className={classes['form-input__hint']}
            id={`${props.id}-hint`}
          >
            {hint}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;
