import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [rootCards, setRootCards] = useState([]);

  const addRootCard = () => {
    const newCard = {
      id: Date.now(),
      title: `Root Card ${rootCards.length + 1}`,
      children: [],
      showchild: true,
    };
    setRootCards([...rootCards, newCard]);
  };


  const addChildCard = (parentId) => {
    const updateCards = (cards) => {
      return cards.map(card => {
        if (card.id === parentId) {
          const childNumber = card.children.length + 1;

          const newChild = {
            id: Date.now(),
            title: `Child Card ${childNumber}`,
            children: [],
            showchild: true,
          };

          return {
            ...card,
            children: [...card.children, newChild],
            showchild: true,
          };
        }

        return {
          ...card,
          children: updateCards(card.children),
        };
      });
    };

    setRootCards(updateCards(rootCards));
  };


  const toggleShowChild = (cardId) => {
    const toggle = (cards) => {
      return cards.map(card => {
        if (card.id === cardId) return { ...card, showchild: !card.showchild };
        return { ...card, children: toggle(card.children) };
      });
    };
    setRootCards(toggle(rootCards));
  };

  const Card = ({ card, level = 1 }) => (
    <div className="card-wrapper">
      <div className="card-container">
        <div className="card-accent"></div>
        <div className="card-main-content">
          <div className="card-info">
            <div className="card-title-row">
              <button
                className={`toggle-icon ${card.showchild ? 'expanded' : ''} ${card.children.length === 0 ? 'hidden' : ''}`}
                onClick={() => toggleShowChild(card.id)}
              >
                ▶
              </button>
              <span className="card-title">{card.title}</span>
            </div>
            <div className="card-subtitle">
              Level {level} • {card.children.length} {card.children.length === 1 ? 'child' : 'children'}
            </div>
          </div>
          <button className="add-child-btn" onClick={() => addChildCard(card.id)}>+</button>
        </div>
      </div>

      {card.showchild && card.children.length > 0 && (
        <div className="nested-children">
          {card.children.map(child => (
            <Card key={child.id} card={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );

  const countAll = (cards) => cards.reduce((acc, card) => acc + 1 + countAll(card.children), 0);

  return (
    <div className="app-container">
      <nav className="navbar-fixed">
        <div className="navbar-inner">
          <div className="header-left">
            <div className="header-icon">🔔</div>
            <div className="header-text">
              <h2>Nested Cards</h2>
              <p>{countAll(rootCards)} cards in {rootCards.length} root nodes</p>
            </div>
          </div>
          <button className="btn-primary" onClick={addRootCard}>+ Add Root Card</button>
        </div>
      </nav>

      <main className="card-feed">
        {rootCards.map(card => <Card key={card.id} card={card} />)}
      </main>
    </div>
  );
};

export default App;
