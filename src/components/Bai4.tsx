import React, { Component } from 'react'

export default class Bai4 extends Component {
    constructor(props) {
    super(props);
    this.state = {
      range: "",
      submittedRange: ""
    };
  }

  handleChange = (e) => {
    this.setState({ range: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault(); 
    this.setState({ submittedRange: this.state.range });
  };
  render() {
    return (
      <div>
        <p>Tiến độ hoàn thành: {this.state.submittedRange} %</p>
        <input type="range" value={this.state.range} onChange={this.handleChange} />
        <br />
        <button onClick={this.handleSubmit}>Submit</button>
      </div>
    )
  }
}
