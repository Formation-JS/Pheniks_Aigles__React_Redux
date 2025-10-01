import { useCallback, useState } from 'react';
import style from './counter.module.css';

// Typage des props du composant
type CounterProps = {
  step?: number;
};

// Constante utilitaire pour le composant
const INITIAL_COUNT = 0;

// Exemple d'un composant avec props et state
export default function Counter({ step = 1 }: CounterProps) {

  // State du composant
  const [count, setCount] = useState(INITIAL_COUNT);

  // Le hook « useCallback » permet de l'optimisation en de mémorisant une fonction.
  // Elle prend deux parametres :
  // - La fonction à mémorisé
  // - Un tableau de dépendence (si une valeur change, la fonction est regénéré)

  const handleIncr = useCallback(() => {
    // Modification du state depuis une valeur précédente
    setCount(prevCount => prevCount + step);
  }, [step]);

  const handleReset = useCallback(() => {
    // Modification du state avec une valeur absolu
    setCount(INITIAL_COUNT);
  }, []);

  // Rendu du composant
  return (
    <div className={style['counter']}>
      <p>Compteur : {count}</p>
      <div className={style['btn-action']}>
        <button onClick={handleIncr}>+ {step}</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}