import { useState } from 'react';

function ValeraForm({ onCreate, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    health: 100,
    alcohol: 0,
    happiness: 0,
    fatigue: 0,
    money: 0,
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: name === 'name' ? value : Number(value) });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onCreate(form);
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Создать Валеру</h2>

      <label>
        Имя
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Например, Валера"
          required
        />
      </label>

      <div className="form-grid">
        <label>
          Здоровье
          <input name="health" type="number" min="0" max="100" value={form.health} onChange={handleChange} />
        </label>
        <label>
          Алкоголь
          <input name="alcohol" type="number" min="0" max="100" value={form.alcohol} onChange={handleChange} />
        </label>
        <label>
          Жизнерадостность
          <input name="happiness" type="number" min="-10" max="10" value={form.happiness} onChange={handleChange} />
        </label>
        <label>
          Усталость
          <input name="fatigue" type="number" min="0" max="100" value={form.fatigue} onChange={handleChange} />
        </label>
        <label>
          Деньги
          <input name="money" type="number" min="0" value={form.money} onChange={handleChange} />
        </label>
      </div>

      <div className="form-buttons">
        <button className="button button-primary" type="submit">Создать</button>
        <button className="button button-light" type="button" onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}

export default ValeraForm;
