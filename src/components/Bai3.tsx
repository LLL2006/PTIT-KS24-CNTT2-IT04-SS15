import React, { Component } from 'react'

export default class Bai3 extends Component {
    constructor(props) {
    super(props);
    this.state = {
      birth: "",
      submittedBirth: ""
    };
  }

  handleChange = (e) => {
    this.setState({ birth: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault(); 
    this.setState({ submittedBirth: this.state.birth });
  };
  render() {
    return (
      <div>
        <p>Ngày sinh: {this.state.submittedBirth}</p>
        <input type="date" value={this.state.birth} onChange={this.handleChange} /><br />
        <button onClick={this.handleSubmit}>Submit</button>
      </div>
    )
  }
}
