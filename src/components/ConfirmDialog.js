import React from 'react';

const ConfirmDialog = ({ message, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="confirm-dialog">
        <div className="dialog-header">
          <h3>⚠️ Confirm Action</h3>
        </div>
        <div className="dialog-body">
          <p>{message}</p>
        </div>
        <div className="dialog-actions">
          <button onClick={onConfirm} className="btn btn-danger">
            ✅ Yes, Delete
          </button>
          <button onClick={onCancel} className="btn btn-secondary">
            ❌ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;