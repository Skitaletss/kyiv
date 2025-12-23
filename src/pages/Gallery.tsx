export default function Gallery() {
  return (
    <div>
      <h2>📷 Галерея фото Києва</h2>
      
      <div className="highlight-box">
        <p style={{ fontSize: '16px' }}>
          Київ вражає своєю красою у будь-яку пору року. Золоті купола соборів, 
          зелені парки, величний Дніпро, сучасні мости - кожен куточок міста унікальний 
          і вартий уваги фотографів.
        </p>
      </div>

      <h3>🏛️ Найкращі локації для фотографій</h3>
      
      <div className="info-grid">
        <div className="info-card">
          <img 
            src="/images/sophia.png" 
            alt="Софійський собор"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Софійський собор</h4>
          <p>Рано вранці, коли м'яке світло падає на золоті купола</p>
        </div>
        <div className="info-card">
          <img 
            src="/images/volodymyrska.png" 
            alt="Володимирська гірка"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Володимирська гірка</h4>
          <p>Панорамний вид на Поділ та Дніпро, особливо на заході сонця</p>
        </div>
        <div className="info-card">
          <img 
            src="/images/andriyivsky.png" 
            alt="Андріївський узвіз"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Андріївський узвіз</h4>
          <p>Найстаріша та найколоритніша вулиця, чудова у будь-який час</p>
        </div>
        <div className="info-card">
          <img 
            src="/images/maidan.png" 
            alt="Майдан Незалежності"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Майдан Незалежності</h4>
          <p>Увечері, коли вмикається підсвітка фонтанів</p>
        </div>
        <div className="info-card">
          <img 
            src="/images/bridge.png" 
            alt="Пішохідний міст"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Пішохідний міст</h4>
          <p>Світанки над Дніпром, романтичні замочки кохання</p>
        </div>
        <div className="info-card">
          <img 
            src="/images/lavra.png" 
            alt="Києво-Печерська лавра"
            style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px', marginBottom: '10px' }}
          />
          <h4>Києво-Печерська лавра</h4>
          <p>Золоті купола на тлі блакитного неба</p>
        </div>
      </div>

      <h3>🌸 Київ у різні пори року</h3>
      
      <h4>Весна (березень-травень)</h4>
      <ul>
        <li><strong>Цвітіння каштанів</strong> - символ Києва (травень)</li>
        <li><strong>Ботанічний сад</strong> - сакура, тюльпани, бузок</li>
        <li><strong>Парки</strong> - свіжа зелень після зими</li>
        <li><strong>Дніпровські набережні</strong> - прогулянки вздовж річки</li>
      </ul>

      <h4>Літо (червень-серпень)</h4>
      <ul>
        <li><strong>Гідропарк</strong> - пляжі, водні розваги</li>
        <li><strong>Фонтани</strong> - працюють на повну потужність</li>
        <li><strong>Відкриті тераси</strong> - кафе на Андріївському узвозі</li>
        <li><strong>Фестивалі</strong> - музичні та культурні події</li>
      </ul>

      <h4>Осінь (вересень-листопад)</h4>
      <ul>
        <li><strong>Золота листва</strong> - парки в жовто-червоних тонах</li>
        <li><strong>Голосіївський ліс</strong> - осінні фарби природи</li>
        <li><strong>М'яке світло</strong> - ідеально для фотографії</li>
        <li><strong>Менше туристів</strong> - спокійна атмосфера</li>
      </ul>

      <h4>Зима (грудень-лютий)</h4>
      <ul>
        <li><strong>Новорічна ялинка</strong> - на Майдані Незалежності</li>
        <li><strong>Засніжені собори</strong> - казкова атмосфера</li>
        <li><strong>Різдвяні ярмарки</strong> - Софійська площа, Контрактова площа</li>
        <li><strong>Зимові пейзажі</strong> - Дніпро у кризі</li>
      </ul>

      <h3>📸 Поради фотографам</h3>
      <div className="info-grid">
        <div className="info-card">
          <h4>Золота година</h4>
          <p>Світлини за годину після світанку або перед заходом - найкраще світло для архітектури</p>
        </div>
        <div className="info-card">
          <h4>Синя година</h4>
          <p>Сутінки - чудовий час для фото з підсвіткою будівель</p>
        </div>
        <div className="info-card">
          <h4>Оглядові майданчики</h4>
          <p>Дзвіниця Софійського собору, "Родіна-Мати", Володимирська гірка</p>
        </div>
        <div className="info-card">
          <h4>Менше людей</h4>
          <p>Ранок у будні дні - найкращий час для фото без натовпу</p>
        </div>
      </div>

      <h3>🎨 Популярні Instagram-локації</h3>
      <ul>
        <li>🏰 Михайлівський Золотоверхий монастир - блакитні стіни та золоті купола</li>
        <li>🌈 Поштова площа - кольорові будинки на Подолі</li>
        <li>🎭 Національна опера - класична архітектура</li>
        <li>🌉 Паркове мосто - романтичний міст з замочками</li>
        <li>🏛️ Золоті ворота - реконструйована давньоруська пам'ятка</li>
      </ul>

      <p style={{ marginTop: '20px', padding: '15px', background: '#fff3cd', borderRadius: '5px', borderLeft: '4px solid #ffc107' }}>
        <strong>💡 Корисна порада:</strong> Завантажте офлайн-карту Києва та позначте 
        цікаві локації заздалегідь. Це допоможе оптимізувати маршрут та не пропустити 
        найкращі місця для фотографій!
      </p>
    </div>
  );
}
