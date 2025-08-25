import React, { Component } from 'react'

export default class StatusBadge extends Component {
  getStatusConfig(status) {
    switch (status) {
      case 'active':
        return {
          backgroundColor: '#dcfce7',
          color: '#166534',
          label: 'Đang hoạt động'
        };
      case 'inactive':
        return {
          backgroundColor: '#fee2e2',
          color: '#991b1b',
          label: 'Ngưng hoạt động'
        };
      default:
        return {
          backgroundColor: '#f3f4f6',
          color: '#374151',
          label: status
        };
    }
  }

  render() {
    const { status } = this.props;
    const config = this.getStatusConfig(status);
    
    return (
      <span style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '9999px',
        fontSize: '12px',
        fontWeight: '500',
        backgroundColor: config.backgroundColor,
        color: config.color
      }}>
        {config.label}
      </span>
    );
  }
}