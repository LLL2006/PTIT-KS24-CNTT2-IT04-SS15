import React, { Component } from 'react'

export default class ActionButtons extends Component {
  render() {
    const buttonStyle = {
      padding: '4px 12px',
      fontSize: '12px',
      fontWeight: '500',
      borderRadius: '4px',
      border: '1px solid',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    };

    return (
      <div style={{ display: 'flex', gap: '8px' }}>
        <button style={{
          ...buttonStyle,
          color: '#2563eb',
          backgroundColor: '#eff6ff',
          borderColor: '#bfdbfe'
        }}>
          Chặn
        </button>
        <button style={{
          ...buttonStyle,
          color: '#ea580c',
          backgroundColor: '#fff7ed',
          borderColor: '#fed7aa'
        }}>
          Sửa
        </button>
        <button style={{
          ...buttonStyle,
          color: '#dc2626',
          backgroundColor: '#fef2f2',
          borderColor: '#fecaca'
        }}>
          Xóa
        </button>
      </div>
    );
  }
}