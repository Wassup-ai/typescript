// ✅ TOP of the file (always imports first)
import React, { Component } from "react";

/*
 Step 1: Define an interface for the component state.
 This ensures 'count' is always a number.
*/
interface CounterState {
  count: number;
}

/*
 Step 2: Since this component has no props,
 we use {} for props and CounterState for state.
*/
class Counter extends Component<{}, CounterState> {
  /*
   Step 3: Initialize state with proper typing.
  */
  state: CounterState = {
    count: 0,
  };

  /*
   Step 4: Type-safe method to update state.
  */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /*
   Step 5: Render method remains mostly the same.
  */
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
