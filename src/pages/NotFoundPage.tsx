import { Link } from 'react-router-dom'
export function NotFoundPage() {
  return <div className="state-panel"><strong>Страница не найдена</strong><span>Проверьте адрес или вернитесь к обзору клуба.</span><Link className="button button-primary" to="/">На главную</Link></div>
}
