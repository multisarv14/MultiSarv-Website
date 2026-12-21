import React from "react";
import ServerErrorPage from "../pages/ServerErrorPage";

interface Props { children?: React.ReactNode }
interface State { failed: boolean }

// Catches render errors anywhere below it and shows the branded 500 page.
export default class ErrorBoundary extends React.Component<Props, State> {
  // Declared explicitly: this repo has no @types/react installed.
  declare props: Props;
  declare state: State;
  constructor(props: Props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error("Unhandled render error", error); }
  render() { return this.state.failed ? <ServerErrorPage /> : this.props.children; }
}
