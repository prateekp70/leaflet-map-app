import React from 'react';

const Sidebar = ({ selectedLocation, onClearLocation }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Location Details</h2>
                {selectedLocation && (
                    <button onClick={onClearLocation} className="close-btn" aria-label="Close details">
                        ×
                    </button>
                )}
            </div>
            {selectedLocation ? (
                <div className="details">
                    <div className="detail-item">
                        <label>Address</label>
                        <p>{selectedLocation.displayName || selectedLocation.address || 'Unknown Location'}</p>
                    </div>
                    <div className="detail-item">
                        <label>Latitude</label>
                        <p>{selectedLocation.lat.toFixed(6)}</p>
                    </div>
                    <div className="detail-item">
                        <label>Longitude</label>
                        <p>{selectedLocation.lng.toFixed(6)}</p>
                    </div>
                    {/* Elevation will be added here later */}
                    {selectedLocation.elevation !== undefined && (
                        <div className="detail-item">
                            <label>Elevation</label>
                            <p>{selectedLocation.elevation} meters</p>
                        </div>
                    )}
                </div>
            ) : (
                <p className="placeholder">Search for a place or click on the map to see details.</p>
            )}

            <style>{`
        .sidebar {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: var(--sidebar-width, 350px);
          background: white;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
          z-index: 1001; /* Above map */
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
          transition: transform 0.3s ease;
        }
        .sidebar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #f1f5f9;
            padding-bottom: 10px;
            margin-bottom: 10px;
        }
        .sidebar h2 {
          font-size: 1.5rem;
          color: #1e293b;
          margin: 0;
        }
        .close-btn {
            background: none;
            border: none;
            font-size: 2rem;
            line-height: 1;
            color: #64748b;
            cursor: pointer;
            padding: 0 5px;
            border-radius: 4px;
            transition: color 0.2s, background-color 0.2s;
        }
        .close-btn:hover {
            color: #ef4444;
            background-color: #f1f5f9;
        }
        .detail-item {
          margin-bottom: 15px;
        }
        .detail-item label {
          display: block;
          font-size: 0.875rem;
          color: #64748b;
          margin-bottom: 4px;
          font-weight: 500;
        }
        .detail-item p {
            font-size: 1rem;
            color: #334155;
            line-height: 1.5;
            word-break: break-word;
        }
        .placeholder {
            color: #94a3b8;
            text-align: center;
            margin-top: 50px;
        }
        @media (max-width: 768px) {
            .sidebar {
                width: 100%;
                height: 40%;
                top: auto;
                bottom: 0;
                border-radius: 20px 20px 0 0;
            }
        }
      `}</style>
        </div>
    );
};

export default Sidebar;
