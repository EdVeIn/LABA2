import './App.css';
import React, {useState} from 'react';
import {PageLayout} from './layouts/PageLayout.js'
import {Button} from './components/button.js'

export default function App(){
  
  const [count,setCount] = useState(0);

  return(
    <PageLayout title="Hello World на React">
      <section id="home">
        <div style={{display: "flex",alignItems:"center", gap:12}}>
          <Button onClick={() => setCount((c) => c+1)}>Нажато: {count}</Button>
          <Button onClick={() => setCount(0)} disabled={count === 0}>Сброс</Button>
        </div>
      </section>

      <section id="about" style={{ marginTop: 24 }}>
        <h3>О страничках.</h3>
        <p>Lorem ipsum about</p>
      </section>

      <section id="contact" style={{ marginTop: 24 }}>
        <h3>Наверное, контакты.</h3>
        <p>Lorem ipsum contacts</p>
      </section>

    </PageLayout>
  );
}