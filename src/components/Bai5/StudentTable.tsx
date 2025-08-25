import React, { Component } from 'react'
import StatusBadge from './StatusBadge';
import ActionButtons from './ActionButtons';

export default class StudentTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [
        {
          id: 1,
          studentId: 'SV001',
          name: 'Nguyễn Văn A',
          birthDate: '21/12/2023',
          email: 'nva@gmail.com',
          status: 'active'
        },
        {
          id: 2,
          studentId: 'SV002',
          name: 'Nguyễn Thị B',
          birthDate: '21/11/2022',
          email: 'ntb@gmail.com',
          status: 'inactive'
        }
      ]
    };
  }

  render() {
    const { students } = this.state;
    
    return (
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse'
        }}>
          <thead style={{ backgroundColor: '#f9fafb' }}>
            <tr>
              {['STT', 'Mã sinh viên', 'Tên sinh viên', 'Ngày sinh', 'Email', 'Trạng thái', 'Chức năng'].map((header, index) => (
                <th key={index} style={{
                  padding: '12px 24px',
                  textAlign: 'left',
                  fontSize: '12px',
                  fontWeight: '500',
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ backgroundColor: 'white' }}>
            {students.map((student, index) => (
              <tr key={student.id} style={{
                borderBottom: index < students.length - 1 ? '1px solid #e5e7eb' : 'none'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}>
                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#111827' }}>
                  {index + 1}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                  {student.studentId}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#111827' }}>
                  {student.name}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#111827' }}>
                  {student.birthDate}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#6b7280' }}>
                  {student.email}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <StatusBadge status={student.status} />
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <ActionButtons />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}