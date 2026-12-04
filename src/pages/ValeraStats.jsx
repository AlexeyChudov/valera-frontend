import { useEffect, useState } from 'react';
import { doValeraAction, getValera, updateValera } from '../services/valeraApi.js';
import StatBar from '../components/StatBar.jsx';

const actions = [
  { id: 'work', title: 'Пойти на работу' },
  { id: 'nature', title: 'Созерцать природу' },
  { id: 'wine', title: 'Пить вино и смотреть сериал' },
  { id: 'bar', title: 'Сходить в бар' },
  { id: 'marginals', title: 'Выпить с маргинальными личностями' },
  { id: 'metro', title: 'Петь в метро' },
  { id: 'sleep', title: 'Спать' },
];

function ValeraStats({ valeraId, onBack }) {
  const [valera, setValera] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeAction, setActiveAction] = useState('');
  const [error, setError] = useState('');
  const [editForm, setEditForm] = useState(null);

  async function loadValera() {
    try {
      setError('');
      const data = await getValera(valeraId);
      setValera(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadValera();
  }, [valeraId]);

  async function handleAction(action) {
    try {
      setActiveAction(action);
      setError('');
      await doValeraAction(valeraId, action);
      await loadValera();
    } catch (err) {
      setError(err.message);
    } finally {
      setActiveAction('');
    }
  }

  async function handleUpdate(event) {
    event.preventDefault();
    try {
      setError('');
      await updateValera(valeraId, editForm);
      setEditForm(null);
      await loadValera();
    } catch (err) { setError(err.message); }
  }

  if (loading) {
    return <p className="muted">Загрузка...</p>;
  }

  if (!valera) {
    return (
      <section>
        <button className="back-button" onClick={onBack}>← К списку</button>
        <p className="error-message">Не удалось загрузить Валеру. {error}</p>
      </section>
    );
  }

  const canWork = valera.alcohol < 50 && valera.fatigue < 10;

  return (
    <section>
      <button className="back-button" onClick={onBack}>← К списку Валер</button>

      <div className="stats-header">
        <div className="large-avatar">{valera.name?.charAt(0)?.toUpperCase() || 'В'}</div>
        <div>
          <p className="eyebrow">СТАТИСТИКА ПЕРСОНАЖА</p>
          <h2>{valera.name}</h2>
          <p className="muted">Следите за состоянием и выбирайте действия.</p>
        </div>
      </div>

      <button className="button button-light edit-toggle" onClick={() => setEditForm(editForm ? null : { ...valera })}>
        {editForm ? 'Закрыть редактирование' : 'Редактировать Валеру'}
      </button>

      {error && <p className="error-message">Ошибка: {error}</p>}

      {editForm && <form className="form-card edit-form" onSubmit={handleUpdate}>
        <h3>Редактирование</h3>
        <label>Имя<input required maxLength="100" value={editForm.name || ''} onChange={event => setEditForm({ ...editForm, name: event.target.value })} /></label>
        <div className="form-grid">
          {[['health', 'Здоровье', 0, 100], ['alcohol', 'Алкоголь', 0, 100], ['happiness', 'Жизнерадостность', -10, 10], ['fatigue', 'Усталость', 0, 100], ['money', 'Деньги', -1000000, 1000000]].map(([key, label, min, max]) => <label key={key}>{label}<input type="number" min={min} max={max} step={key === 'money' ? '0.01' : '1'} required value={editForm[key]} onChange={event => setEditForm({ ...editForm, [key]: Number(event.target.value) })} /></label>)}
        </div>
        <div className="form-buttons"><button className="button button-primary">Сохранить</button><button className="button button-light" type="button" onClick={() => setEditForm(null)}>Отмена</button></div>
      </form>}

      <div className="stats-card">
        <h3>Состояние Валеры</h3>
        <StatBar title="Здоровье" value={valera.health} />
        <StatBar title="Алкоголь" value={valera.alcohol} />
        <StatBar title="Жизнерадостность" value={valera.happiness} min={-10} max={10} />
        <StatBar title="Усталость" value={valera.fatigue} />
        <div className="money-row">
          <span>Деньги</span>
          <strong>{valera.money} ₽</strong>
        </div>
      </div>

      <div className="actions-section">
        <h3>Действия</h3>
        <div className="actions-grid">
          {actions.map((action) => {
            const disabled = activeAction !== '' || (action.id === 'work' && !canWork);
            return (
              <button
                key={action.id}
                className="button action-button"
                disabled={disabled}
                onClick={() => handleAction(action.id)}
              >
                {activeAction === action.id ? 'Выполняется...' : action.title}
              </button>
            );
          })}
        </div>
        {!canWork && (
          <p className="hint">На работу можно идти, когда алкоголь меньше 50, а усталость меньше 10.</p>
        )}
      </div>
    </section>
  );
}

export default ValeraStats;
