import React from 'react';
import clsx from 'clsx';
import classes from './styles.module.scss';

export interface SubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  badge?: string;
  loading?: boolean;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({
  children,
  badge,
  loading = false,
  disabled,
  className,
  ...props
}) => {
  return (
    <div className={classes['submit-button__wrapper']}>
      <button
        type="submit"
        className={clsx(classes['submit-button'], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className={classes['submit-button__loader']}>Loading...</span>
        ) : (
          children
        )}
      </button>

      {badge && (
        <span className={classes['submit-button__badge']}>{badge}</span>
      )}
    </div>
  );
};

export default SubmitButton;
