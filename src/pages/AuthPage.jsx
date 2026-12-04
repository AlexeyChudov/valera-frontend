import { useState } from 'react';
import { loginUser, registerUser } from '../services/valeraApi.js';

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'register') {
        onLogin(await registerUser({ email, password, username }));
      } else {
        onLogin(await loginUser({ email, password }));
      }
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <section className="auth-wrap">
    <form className="form-card auth-card" onSubmit={submit}>
      <p className="eyebrow">МАРГИНАЛ ВАЛЕРА</p>
      <h2>{mode === 'login' ? 'С возвращением' : 'Новый аккаунт'}</h2>
      <p className="muted">{mode === 'login' ? 'Войдите, чтобы управлять своими Валерами.' : 'Создайте аккаунт и заведите первого персонажа.'}</p>
      {mode === 'register' && <label>Имя пользователя<input value={username} onChange={e => setUsername(e.target.value)} minLength="2" maxLength="80" required autoComplete="username" /></label>}
      <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" /></label>
      <label>Пароль<input type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={mode === 'register' ? 8 : undefined} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
      {error && <p className="error-message">{error}</p>}
      <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}</button>
      <button className="text-button" type="button" onClick={() => { setError(''); setMode(mode === 'login' ? 'register' : 'login'); }}>
        {mode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
      </button>
    </form>
  </section>;
}
