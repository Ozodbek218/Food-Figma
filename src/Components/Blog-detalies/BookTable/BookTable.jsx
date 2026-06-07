import React from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import mapImg from '../../../assets/img57.png'; 
import './BookTable.css'; 

export default function BookTable() {
  return (
    <div className="book-table-container">
      
      {/* 1. Sarlavha qismi */}
      <div className="header-section">
        <h1 className="main-title">Book A Table</h1>
        <p className="sub-title">
          We consider all the drivers of change gives you the components you need to change to create a truly happens.
        </p>
      </div>

      {/* 2. Pastki qavat (CSS Grid orqali boshqariladi) */}
      <div className="bottom-grid-layout">
        
        {/* Orqa fondagi xarita */}
        <img src={mapImg} alt="Map Background" className="map-image-bg" />

        {/* Forma kartasi (Hech qanday relative yoki minus marginlarsiz yarmi tepada turadi) */}
        <div className="form-card">
          <form onSubmit={(e) => e.preventDefault()} className="booking-form">
            
            {/* 1-qator: Sana va Vaqt */}
            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Date</label>
                <div className="input-container">
                  <input type="text" defaultValue="04/01/2021" className="form-input" />
                  <Calendar className="input-icon" />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Time</label>
                <div className="input-container">
                  <select defaultValue="06:30 PM" className="form-select">
                    <option value="06:30 PM">06:30 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                    <option value="07:30 PM">07:30 PM</option>
                  </select>
                  <ChevronDown className="input-icon" />
                </div>
              </div>
            </div>

            {/* 2-qator: Ism va Telefon */}
            <div className="form-row">
              <div className="input-group">
                <label className="input-label">Name</label>
                <div className="input-container">
                  <input type="text" placeholder="Enter your name" className="form-input" />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Phone</label>
                <div className="input-container">
                  <input type="tel" placeholder="x-xxx-xxx-xxxx" className="form-input" />
                </div>
              </div>
            </div>

            {/* 3-qator: Odamlar soni */}
            <div className="input-group">
              <label className="input-label">Total Person</label>
              <div className="input-container">
                <select defaultValue="1 Person" className="form-select">
                  <option value="1 Person">1 Person</option>
                  <option value="2 Persons">2 Persons</option>
                  <option value="3 Persons">3 Persons</option>
                  <option value="4+ Persons">4+ Persons</option>
                </select>
                <ChevronDown className="input-icon" />
              </div>
            </div>

            {/* Tugma */}
            <button type="submit" className="submit-btn">
              Book A Table
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}
