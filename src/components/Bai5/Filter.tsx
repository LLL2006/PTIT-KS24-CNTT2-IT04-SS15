import React, { Component } from 'react'

export default class Filter extends Component {
  render() {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <select style={{
          padding: '8px 12px',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          fontSize: '14px',
          minWidth: '200px',
          outline: 'none'
        }}>
          <option>Sắp xếp theo tuổi</option>
        </select>
        <input
          type="text"
          placeholder="Tìm kiếm tên khoa theo tên hoặc email..."
          style={{
            flex: 1,
            maxWidth: '400px',
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            fontSize: '14px',
            outline: 'none'
          }}
        />
      </div>
    );
  }
}