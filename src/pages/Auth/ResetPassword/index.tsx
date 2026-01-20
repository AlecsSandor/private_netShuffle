import React, { useState } from 'react';
import FormInput from '../../../components/FormInput';
import SubmitButton from '../../../components/Button';
import classes from './styles.module.scss';

// Logo component
const Logo: React.FC = () => (
  <div className={classes['resetPassword-form__logo']}>
    <div className={classes['resetPassword-form__logo-icon']}>
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M7 7h4v10H7V7zm6 0h4l-2 5 2 5h-4l-2-5 2-5z"
          fill="currentColor"
        />
      </svg>
    </div>
  </div>
);

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginProps {
  onSubmit?: (data: LoginData) => void;
  onGoogleLogin?: () => void;
  onGithubLogin?: () => void;
  onSignUpClick?: () => void;
  onForgotPassword?: () => void;
  title?: string;
  loading?: boolean;
}

const ResetPassword: React.FC<LoginProps> = ({
  onSubmit,
  onGoogleLogin,
  onGithubLogin,
  onSignUpClick,
  onForgotPassword,
  title = 'Log in to Resend',
  loading = false,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateEmail = (value: string): string | undefined => {
    if (!value) return 'Email is required';
    if (!value.includes('@')) {
      return `Please include an '@' in the email address. '${value}' is missing an '@'.`;
    }
    return undefined;
  };

  const handleEmailBlur = () => {
    setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = !password ? 'Password is required' : undefined;

    setErrors({ email: emailError, password: passwordError });

    if (!emailError && !passwordError) {
      onSubmit?.({ email, password });
    }
  };

  return (
    <div className={classes['resetPassword-form__container']}>
      <div className={classes['resetPassword-form__card']}>
        <Logo />

        <div className={classes['resetPassword-form__header']}>
          <h1 className={classes['resetPassword-form__header-title']}>{title}</h1>
          <p className={classes['resetPassword-form__header-subtitle']}>
            Include the email address associated with your account and we’ll send you an email with instructions to reset your password.{' '}

          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={classes['resetPassword-form__fields']}>
            <FormInput
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={handleEmailBlur}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className={classes['resetPassword-form__submit']}>
            <SubmitButton loading={loading} disabled={true}>
              Send Reset Instructions
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;