export function LoadingState() {
  return <div className="state-panel"><span className="loader" />Загрузка данных...</div>
}

export function ErrorState({ error, onRetry }: { error: Error; onRetry: () => void }) {
  return (
    <div className="state-panel error-panel">
      <strong>Не удалось загрузить данные</strong>
      <span>{error.message}</span>
      <button className="button" onClick={onRetry}>Повторить</button>
    </div>
  )
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="state-panel"><strong>{title}</strong><span>{text}</span></div>
}
