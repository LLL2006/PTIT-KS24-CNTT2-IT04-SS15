import React, { Component } from 'react'

export default class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            value: 0
        }
    }

    componentDidMount() {
        this.timer = setInterval(() => {
            this.setState(prevState => ({
               value: prevState.value >= 10 ? 0 : prevState.value + 1
            }));
        }, 1000);
    }

  componentWillUnmount() {
    clearInterval(this.timer);
  }
  render() {
    return (
      <div>Counter: {this.state.value}</div>
    )
  }
}
