import React, { useState } from 'react';
import FormInput from '../../../components/FormInput';
import SocialButton from '../../../components/SocialButton';
import SubmitButton from '../../../components/Button';
import Divider from '../../../components/Divider';
import classes from './styles.module.scss';

// Logo component
const Logo: React.FC = () => (
  <div className={classes['singup-form__logo']}>
    <div className={classes['singup-form__logo-icon']}>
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

const SignUp: React.FC<LoginProps> = ({
  onSubmit,
  onGoogleLogin,
  onGithubLogin,
  onSignUpClick,
  onForgotPassword,
  title = 'Create a new account',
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
    <div className={classes['singup-form__container']}>
      <div className={classes['singup-form__card']}>
        <Logo />

        <div className={classes['singup-form__header']}>
          <h1 className={classes['singup-form__header-title']}>{title}</h1>
          <p className={classes['singup-form__header-subtitle']}>
            Have an account already?{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSignUpClick?.();
              }}
            >
              Sign In
            </a>
            .
          </p>
        </div>

        <div className={classes['singup-form__social']}>
          <SocialButton provider="google" onClick={onGoogleLogin}>
            Login with Google
          </SocialButton>
          <SocialButton provider="github" onClick={onGithubLogin}>
            Login with GitHub
          </SocialButton>
        </div>

        <Divider />

        <form onSubmit={handleSubmit}>
          <div className={classes['singup-form__fields']}>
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

            <FormInput
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder="••••••••••"
              autoComplete="current-password"
            />
          </div>

          <div className={classes['singup-form__submit']}>
            <SubmitButton loading={loading} disabled={true}>
              Sign Up
            </SubmitButton>
          </div>
        </form>

        <p className={classes['singup-form__footer']}>
          By signing in, you agree to our <a href="#">Terms</a> and{' '}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default SignUp;