import React, { useState } from 'react';
import FormInput from '../../components/FormInput';
import SubmitButton from '../../components/Button';
import classes from './styles.module.scss';

const Contact: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // simulate submit
    setTimeout(() => {
      setLoading(false);
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <div className={classes['contact__container']}>
      <div className={classes['contact__grid']}>
        {/* LEFT */}
        <div className={classes['contact__form']}>
          <h1 className={classes['contact__title']}>Get in touch</h1>

          <form onSubmit={handleSubmit}>
            <div className={classes['contact__fields']}>
              <FormInput
                id="email"
                label="Email address"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className={classes['contact__textarea']}>
                <label htmlFor="message">How can we help?</label>
                <textarea
                  id="message"
                  placeholder="I'd like to know how Resend can help me with..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>

            <SubmitButton loading={loading}>Submit</SubmitButton>
          </form>
        </div>

        {/* RIGHT */}
        <aside className={classes['contact__info']}>
          <div>
            <span>Get help</span>
            <a href="mailto:support@resend.com">support@resend.com</a>
          </div>

          <div>
            <span>Work at Resend</span>
            <a href="mailto:careers@resend.com">careers@resend.com</a>
          </div>

          <div>
            <span>Report security concerns</span>
            <a href="mailto:security@resend.com">security@resend.com</a>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Contact;
