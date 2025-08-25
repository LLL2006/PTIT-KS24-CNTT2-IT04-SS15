import React, { Component } from 'react'

export default class Bai2 extends Component {
    constructor(props) {
    super(props);
    this.state = {
      color: "",
      submittedColor: ""
    };
  }

  handleChange = (e) => {
    this.setState({ color: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault(); 
    this.setState({ submittedColor: this.state.color });
  };
  render() {
    return (
      <div>
        <h2>Color: {this.state.submittedColor}</h2>
        <h3>Form</h3>
        <div>Màu sắc</div>
        <input type="color" value={this.state.color} onChange={this.handleChange}/><br />
        <button onClick={this.handleSubmit}>Submit</button>
      </div>
    )
  }
}
