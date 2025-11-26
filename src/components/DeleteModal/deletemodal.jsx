import { Check, X } from 'lucide-react';
import './deletemodal.css';

const DeleteModal = ({ onDisplay, onModel, deleteId, onDelete }) => {
  return (
    <div
      className="delete-modal"
      style={{ display: onModel ? 'block' : 'none' }}
    >
      <p>Are you sure you want to delete?</p>
      <div className="delete-icon">
        <Check
          className="check"
          onClick={() => {
            onDelete(deleteId);
            onDisplay(false);
          }}
        />
        <X
          className="uncheck"
          onClick={() => {
            onDisplay(false);
          }}
        />
      </div>
    </div>
  );
};

export default DeleteModal;
