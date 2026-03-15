import { useState, useEffect } from 'react';

// BAD PRACTICE: Defining untyped props or using `any` without explicit necessity
interface UseCardProps {
  id: any; // 1. Using `any` for standard prop
  data: any; // 2. Using `any` for data object
  onClick?: (e: any) => void; // 3. Event typed as `any`
}

// Componente de ejemplo para verificar el hook (Opcional, pero ayuda a corregir errores de compilación si se usa incorrectamente)
const CardComponent = () => {
  const { cardState, handleClick } = useCard({ id: 1, data: { status: 'active' } });
  return <div onClick={handleClick}>{cardState.isActive ? 'Active' : 'Inactive'}</div>;
};

export const useCard = ({ id, data, onClick }: UseCardProps) => {
  // BAD PRACTICE: Any typed state
  const [cardState, setCardState] = useState<any>({
    isActive: false,
    error: null
  });

  // BAD PRACTICE: Using useEffect with empty dependency array (ignores data changes)
  useEffect(() => {
    if (data && data.status === 'active') {
      // BAD PRACTICE: Direct mutation of state (though React usually catches this, it's a bad habit)
      cardState.isActive = true;
      setCardState(cardState);
    }
  }, []);

  // BAD PRACTICE: Implicit return type (TS infers any)
  const handleClick = (e: any) => {
    if (onClick) {
      onClick(e);
    }
    setCardState((prev: any) => ({
      ...prev,
      isActive: !prev.isActive
    }));
  };

  // BAD PRACTICE: Returning untyped complex object
  return {
    cardState,
    handleClick,
    // BAD PRACTICE: Exposing setter directly without abstraction
    setCardState
  };
};

export default useCard;