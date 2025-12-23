export default function Home() {
  return (
    <div>
      <h1>🇺🇦 Київ - столиця України</h1>
      
      <img 
        src="https://images.unsplash.com/photo-1605641886608-6e9dc6b5b3e6?w=1200&h=400&fit=crop" 
        alt="Київ панорама"
        style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
      />
      
      <div className="highlight-box">
        <p style={{ fontSize: '18px', fontWeight: '500' }}>
          Київ - одне з найдавніших міст Європи, засноване понад 1500 років тому. 
          За легендою місто заснували брати Кий, Щек, Хорив та їхня сестра Либідь.
        </p>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <h4>👥 Населення</h4>
          <p>Близько 3 мільйонів осіб</p>
        </div>
        <div className="info-card">
          <h4>📍 Площа</h4>
          <p>839 км²</p>
        </div>
        <div className="info-card">
          <h4>🌊 Розташування</h4>
          <p>На березі річки Дніпро</p>
        </div>
        <div className="info-card">
          <h4>🏛️ Заснування</h4>
          <p>V-VI століття н.е.</p>
        </div>
      </div>

      <h2>Чому варто відвідати Київ?</h2>
      <ul style={{ fontSize: '16px' }}>
        <li><strong>Багата історія:</strong> понад 1500 років культурної спадщини</li>
        <li><strong>ЮНЕСКО:</strong> Софійський собор та Києво-Печерська лавра - об'єкти Всесвітньої спадщини</li>
        <li><strong>Зелене місто:</strong> одне з найзеленіших міст Європи з численними парками</li>
        <li><strong>Архітектура:</strong> унікальне поєднання стилів від візантійського до модерну</li>
        <li><strong>Культура:</strong> понад 40 музеїв, 60 театрів та багато культурних подій</li>
        <li><strong>Гастрономія:</strong> традиційна українська кухня та сучасні ресторани</li>
      </ul>

      <h3>Цікаві факти</h3>
      <p>🚇 <strong>Київський метрополітен</strong> - один з найглибших у світі (до 105 метрів)</p>
      <p>🌉 <strong>Мости через Дніпро</strong> - у місті 15 мостів різних типів</p>
      <p>🎓 <strong>Освіта:</strong> понад 200 вищих навчальних закладів</p>
      <p>🌳 <strong>Парки:</strong> близько 60 парків та скверів</p>
    </div>
  );
}
