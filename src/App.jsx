import { useEffect, useState } from 'react';
import ValeraList from './pages/ValeraList.jsx';
import ValeraStats from './pages/ValeraStats.jsx';
import AuthPage from './pages/AuthPage.jsx';
import { getCurrentUser, logoutUser } from './services/valeraApi.js';

function App() {
  const [selectedValera, setSelectedValera] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoadingCurrentUser, setIsLoadingCurrentUser] = useState(true);

  useEffect(() => {
    function expired() { setCurrentUser(null); setSelectedValera(null); }
    window.addEventListener('valera-auth-expired', expired);
    return () => window.removeEventListener('valera-auth-expired', expired);
  }, []);

  useEffect(() => {
    let cancelled = false;
    getCurrentUser()
      .then(result => {
        if (!cancelled) setCurrentUser(result.user);
      })
      .catch(() => {
        if (!cancelled) setCurrentUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingCurrentUser(false);
      });
    return () => { cancelled = true; };
  }, []);

  function handleLogin(result) {
    setCurrentUser(result.user);
  }

  async function handleLogout() {
    try { await logoutUser(); }
    catch { /* UI state is cleared even if the API is unavailable */ }
    setCurrentUser(null); setSelectedValera(null);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">В</div>
          <div>
            <h1>Маргинал Валера</h1>
            <p>{currentUser ? `${currentUser.username} · ${currentUser.role === 'Admin' ? 'Администратор' : 'Пользователь'}` : 'Симулятор жизни'}</p>
          </div>
          {currentUser && <button className="button button-light header-logout" onClick={handleLogout}>Выйти</button>}
        </div>
      </header>

      <main className="main">
        {isLoadingCurrentUser ? null : !currentUser ? <AuthPage onLogin={handleLogin} /> : selectedValera === null ? (
          <ValeraList onSelect={setSelectedValera} role={currentUser.role} />
        ) : (
          <ValeraStats
            valeraId={selectedValera.id}
            onBack={() => setSelectedValera(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
