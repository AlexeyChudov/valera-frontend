import { useEffect, useState } from 'react';
import { createValera, deleteValera, getValeras } from '../services/valeraApi.js';
import ValeraCard from '../components/ValeraCard.jsx';
import ValeraForm from '../components/ValeraForm.jsx';

function ValeraList({ onSelect, role }) {
  const [valeras, setValeras] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  async function loadValeras() {
    try {
      setError('');
      const data = await getValeras(role);
      setValeras(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadValeras();
  }, []);

  async function handleCreate(valera) {
    try {
      await createValera(valera);
      setShowForm(false);
      loadValeras();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(valera) {
    if (!window.confirm(`Удалить Валеру «${valera.name}»?`)) return;
    try {
      setDeletingId(valera.id);
      await deleteValera(valera.id);
      await loadValeras();
    } catch (err) { setError(err.message); }
    finally { setDeletingId(null); }
  }

  const filteredValeras = valeras.filter((valera) =>
    (valera.name || '').toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ВАШИ ПЕРСОНАЖИ</p>
          <h2>Список Валер</h2>
          <p className="muted">Выберите персонажа, чтобы посмотреть его состояние.</p>
        </div>
        <button className="button button-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Закрыть форму' : '+ Создать Валеру'}
        </button>
      </div>

      {showForm && (
        <ValeraForm onCreate={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      <input
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Поиск по имени..."
      />

      {error && <p className="error-message">Ошибка: {error}</p>}
      {loading ? (
        <p className="muted">Загрузка...</p>
      ) : filteredValeras.length === 0 ? (
        <div className="empty-state">
          <h3>Валеры не найдены</h3>
          <p>Создайте первого персонажа или измените поисковый запрос.</p>
        </div>
      ) : (
        <div className="valera-list">
          {filteredValeras.map((valera) => (
            <div className="valera-card-row" key={valera.id}>
              <ValeraCard valera={valera} onClick={() => onSelect(valera)} />
              <button className="button button-danger" disabled={deletingId !== null} onClick={() => handleDelete(valera)}>
                {deletingId === valera.id ? 'Удаление…' : 'Удалить'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ValeraList;
