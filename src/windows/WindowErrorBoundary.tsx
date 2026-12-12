import { Component, type ReactNode } from 'react'

export class WindowErrorBoundary extends Component<
  { children: ReactNode; title: string },
  { failed: boolean; retried: boolean }
> {
  state = { failed: false, retried: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <div className="empty-state window-error">
        <div role="alert">
          <h1>Couldn’t open {this.props.title}</h1>
          <p>{this.state.retried
            ? 'If this keeps happening, reload the page. Reloading closes all windows.'
            : 'Try again or close this window.'}</p>
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.currentTarget.closest('[data-window-id]')
              ?.querySelector<HTMLElement>('[data-window-focus-target]')?.focus({ preventScroll: true })
            this.setState({ failed: false, retried: true })
          }}
        >
          Try again
        </button>
      </div>
    )
  }
}
