import React, { Component } from 'react';

// Fixed Profile component
class Profile extends Component {
  constructor(props) {
    super(props);
    //  <p>Age: {this.state.age}</p>  Bug: using this.state without defining it!
    this.state = {
      age: 25 
    };
  }

  render() {
    return (
      <div>
        <h2>{this.props.name}</h2>
        <p>Age: {this.state.age}</p>
      </div>
    );
  }
}

// App component
function App() {
  return (
    <div className="App">
      <h1>User Profiles</h1>
      <Profile name="Alice" />
    </div>
  );
}

export default App;
