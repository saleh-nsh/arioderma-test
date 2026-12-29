import { Component } from 'react';
import type { ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div role="alert" className="rounded-2xl border border-line bg-paper p-6 text-center">
      <p className="font-bold">مشکلی در نمایش این بخش پیش آمد.</p>
      <p className="mt-1 text-sm text-muted">صفحه را تازه‌سازی کنید؛ سبد و سفارش‌های آزمایشی شما در همین مرورگر نگه داشته شده‌اند.</p>
      <button type="button" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white" onClick={() => window.location.reload()}>تازه‌سازی صفحه</button>
    </div>;
  }
}
