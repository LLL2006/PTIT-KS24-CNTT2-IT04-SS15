import React, { Component } from 'react'
import Header from './Header';
import Filter from './Filter';
import StudentTable from './StudentTable';
import Pagination from './Pagination';

export default class StudentManagement extends Component {
  render() {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f9fafb',
        padding: '24px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          <Header />
          <Filter />
          <StudentTable />
          <Pagination />
        </div>
      </div>
    );
  }
}