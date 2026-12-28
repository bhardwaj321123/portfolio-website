import { Component } from "react";

// If the 3D scene fails (for example, on a device without WebGL), show the page
// without it. React only offers this as a class component.
export default class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
