import React, { useState } from 'react';

const Like = () => {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(50);

  const handleClick = () => {
    if (liked) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setLiked(!liked);
  };

  return (
    <div>
      <button onClick={handleClick}>
        {liked ? '💙' : '🤍'} {count}
      </button>
    </div>
  );
};

export default Like;
