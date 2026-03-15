import { useState, useEffect } from 'react';

// GOOD PRACTICE: Define explicit types for props
interface CardData {
  status: string;
}

interface UseCardProps {
  id: number;
  data: CardData;
  onClick?: (e: React.MouseEvent) => void;
}

// GOOD PRACTICE: Use descriptive names
const CardExample = () => {
  const { cardState, handleClick } = useCard({ id: 1, data: { status: 'active' } });
  return <div onClick={handleClick}>{cardState.isActive ? 'Active' : 'Inactive'}</div>;
};

export const useCard = ({ id, data, onClick }: UseCardProps) => {
  // GOOD PRACTICE: Define explicit state type
  interface CardState {
    isActive: boolean;
    error: string | null;
  }

  const [cardState, setCardState] = useState<CardState>({
    isActive: false,
    error: null
  });

  // GOOD PRACTICE: Include all dependencies in useEffect
  useEffect(() => {
    if (data && data.status === 'active') {
      // GOOD PRACTICE: Use functional update to avoid direct mutation
      setCardState((prev) => ({
        ...prev,
        isActive: true
      }));
    }
  }, [data]); // Include data as dependency

  // GOOD PRACTICE: Type event parameter
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e);
    }
    // GOOD PRACTICE: Use functional update
    setCardState((prev) => ({
      ...prev,
      isActive: !prev.isActive
    }));
  };

  // GOOD PRACTICE: Return typed object
  return {
    cardState,
    handleClick
    // NOTE: We removed setCardState from return to avoid exposing setter directly
  };
};

export default useCard;