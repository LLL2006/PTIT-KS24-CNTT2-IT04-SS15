import React, { Component } from 'react'

export default class Pagination extends Component {
  render() {
    const buttonStyle = {
      padding: '8px 12px',
      borderRadius: '6px',
      border: '1px solid #d1d5db',
      backgroundColor: 'white',
      color: '#374151',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    };

    const activeButtonStyle = {
      ...buttonStyle,
      backgroundColor: '#2563eb',
      color: 'white',
      borderColor: '#2563eb'
    };

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '4px',
        marginTop: '24px'
      }}>
        <button style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'white'}>
          ‹
        </button>
        
        <button style={activeButtonStyle}>1</button>
        <button style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'white'}>2</button>
        <button style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'white'}>3</button>
        <button style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'white'}>4</button>
        
        <button style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#f9fafb'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'white'}>
          ›
        </button>
      </div>
    );
  }
}