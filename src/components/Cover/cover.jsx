import './cover.css';

const Cover = ({ onDisplay, onModel }) => {
  return (
    <div
      className="cover"
      onClick={() => onDisplay(false)}
      style={{
        display: onModel ? 'block' : 'none',
      }}
    ></div>
  );
};

export default Cover;
