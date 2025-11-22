// src/components/hoc/Hoc.jsx
import React from 'react';

// HOC 2: For fetching data
export const withFetch = (WrappedComponent) => {
  return class extends React.Component {
    constructor() {
      super();
      this.state = {
        data: null,
        loading: true,
        error: null,
      };
    }

    componentDidMount() {
      fetch('https://api.github.com/users')
        .then((res) => res.json())
        .then((data) => this.setState({ data, loading: false }))
        .catch((error) => this.setState({ error, loading: false }));
    }

    render() {
      return (
        <WrappedComponent
          {...this.props}
          data={this.state.data}
          loading={this.state.loading}
          error={this.state.error}
        />
      );
    }
  };
};
