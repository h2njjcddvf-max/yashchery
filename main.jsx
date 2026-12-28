import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, Library, Swords, ChartNoAxesColumnIncreasing, Users, Search, ChevronRight, Crown, Sparkles, CheckCircle2 } from 'lucide-react';
import './style.css';

const foundation = [
  'Введение в ортопедическую стоматологию',
  'Анатомия зубов и зубных рядов',
  'Биомеханика и функции зубочелюстной системы',
  'Дефекты зубных рядов и их классификации',
  'Обследование пациента',
  'Окклюзия и артикуляция',
  'Препарирование зубов',
  'Оттиски, модели и рабочие процессы',
  'Основные виды ортопедических конструкций'
];
const advanced = [
  'Сложные окклюзионные концепции',
  'Комплексная реабилитация',
  'Адгезивные протоколы',
  'Керамика и диоксид циркония',
  'Виниры, вкладки и накладки',
  'Цифровые оттиски и CAD/CAM',
  'Протезирование на имплантатах',
  'Эстетическая реабилитация',
  'Осложнения и разбор сложных случаев'
];

function App() {
  const [tab, setTab] = useState('Главная');
  const [done, setDone] = useState([]);
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('foundation');
  const menu = [
    ['Главная', Sparkles], ['Академия', BookOpen], ['Ящеротека', Library],
    ['Дуэли', Swords], ['Прогресс', ChartNoAxesColumnIncreasing], ['Участники', Users]
  ];
  const topics = (level === 'foundation' ? foundation : advanced).filter(x => x.toLowerCase().includes(query.toLowerCase()));
  const toggle = (x) => setDone(old => old.includes(x) ? old.filter(v => v !== x) : [...old, x]);
  return <div className="app">
    <aside className="sidebar">
      <div className="brand"><div className="mascot">🦎</div><div><b>ЦИРКОНИЕВЫЕ</b><strong>ЯЩЕРЫ</strong><small>СТОМАТОЛОГИЧЕСКАЯ АКАДЕМИЯ</small></div></div>
      <nav>{menu.map(([name, Icon]) => <button className={tab===name?'active':''} onClick={()=>setTab(name)} key={name}><Icon size={18}/>{name}</button>)}</nav>
      <div className="side-note"><span>✦</span><p>Знания, которые<br/>приживаются.</p></div>
    </aside>
    <main>
      <header><div><span className="eyebrow">ЛИЧНАЯ УЧЕБНАЯ СРЕДА</span><h1>{tab === 'Главная' ? 'Добро пожаловать в лабораторию' : tab}</h1></div><div className="avatar">А · Г</div></header>
      {tab === 'Главная' && <>
        <section className="hero"><div><span className="pill">ОРТОПЕДИЧЕСКАЯ СТОМАТОЛОГИЯ</span><h2>Учимся глубже.<br/><em>Думаем как клиницисты.</em></h2><p>От крепкого фундамента до сложных клинических решений — шаг за шагом.</p><button className="primary" onClick={()=>setTab('Академия')}>Перейти к обучению <ChevronRight size={17}/></button></div><div className="tooth">🦷<span>✦</span></div></section>
        <div className="section-head"><div><span className="eyebrow">ТВОЙ МАРШРУТ</span><h2>Академия знаний</h2></div><button className="text-button" onClick={()=>setTab('Академия')}>Все модули <ChevronRight size={16}/></button></div>
        <div className="level-grid"><article className="level-card"><div className="card-icon">01</div><span className="pill">FOUNDATION</span><h3>Восстановить основу</h3><p>Систематизируем базу и возвращаем уверенность в фундаментальных темах.</p><button onClick={()=>{setLevel('foundation');setTab('Академия')}}>Открыть программу <ChevronRight size={16}/></button></article><article className="level-card advanced"><div className="card-icon">02</div><span className="pill">ADVANCED</span><h3>Выйти на новый уровень</h3><p>Современные протоколы, сложные случаи и клиническое мышление.</p><button onClick={()=>{setLevel('advanced');setTab('Академия')}}>Открыть программу <ChevronRight size={16}/></button></article></div>
        <div className="bottom-grid"><article className="mini-panel"><span className="eyebrow">ВАША КОМАНДА</span><h3>Два ящера — одна академия</h3><div className="people"><span>Анастасия</span><span>Глеб</span></div></article><article className="mini-panel"><span className="eyebrow">ПРОГРЕСС</span><h3>{done.length} тем завершено</h3><div className="progress"><i style={{width:Math.min(done.length/18*100,100)+'%'}}/></div><small>Отмечайте изученные темы в Академии</small></article></div>
      </>}
      {tab === 'Академия' && <><div className="section-head"><div><span className="eyebrow">ПРОГРАММА ОБУЧЕНИЯ</span><h2>Ортопедическая стоматология</h2></div></div><div className="switch"><button className={level==='foundation'?'selected':''} onClick={()=>setLevel('foundation')}>01 · Foundation</button><button className={level==='advanced'?'selected':''} onClick={()=>setLevel('advanced')}>02 · Advanced</button></div><label className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти тему..."/></label><div className="topic-list">{topics.map((x,i)=><button className="topic" key={x} onClick={()=>toggle(x)}><span className="number">{String(i+1).padStart(2,'0')}</span><span>{x}</span>{done.includes(x)?<CheckCircle2 className="checked"/>:<ChevronRight/>}</button>)}</div></>}
      {tab === 'Ящеротека' && <section className="empty"><Library size={35}/><h2>Ящеротека</h2><p>Здесь будет ваша библиотека: конспекты, атласы, статьи и полезные материалы.</p></section>}
      {tab === 'Дуэли' && <section className="empty"><Swords size={35}/><h2>Интеллектуальный поединок</h2><p>Соревнования между Анастасией и Глебом появятся после подключения общей базы данных.</p></section>}
      {tab === 'Прогресс' && <section className="empty"><ChartNoAxesColumnIncreasing size={35}/><h2>Ваш прогресс</h2><p>Завершено тем: <b>{done.length}</b>. Сейчас отметки сохраняются только в этом браузере.</p></section>}
      {tab === 'Участники' && <div className="people-cards"><article><div className="person-avatar">А</div><h3>Анастасия</h3><span>Участник академии</span></article><article><div className="person-avatar">Г</div><h3>Глеб</h3><span>Участник академии</span></article></div>}
      <footer>ЦИРКОНИЕВЫЕ ЯЩЕРЫ <span>·</span> Учебная лаборатория стоматологии</footer>
    </main>
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
