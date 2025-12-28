import { useEffect, useState } from 'react'

function App() {
  const [helloData, setHelloData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchHello = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('http://localhost:8080/api/hello')
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        const data = await res.json()
        setHelloData(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    fetchHello()
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>Monorepo Demo</h1>
        <p>React 프론트 + Spring Boot 백엔드 기본 예제</p>
      </header>

      <main className="content">
        <section className="card">
          <h2>백엔드 상태</h2>

          {loading && <p>백엔드에서 데이터 가져오는 중...</p>}
          {error && (
            <p className="error">
              백엔드 호출 실패: {error}
            </p>
          )}

          {helloData && (
            <div className="hello-result">
              <p><strong>message:</strong> {helloData.message}</p>
              <p><strong>serverTime:</strong> {helloData.serverTime}</p>
            </div>
          )}

          {!loading && !error && !helloData && (
            <p>아직 데이터가 없습니다.</p>
          )}
        </section>

        <section className="card">
          <h2>설명</h2>
          <ul>
            <li>백엔드: <code>GET /api/hello</code></li>
            <li>Actuator: <code>/actuator/health</code>, <code>/actuator/info</code></li>
            <li>프론트: 이 페이지에서 백엔드 응답을 표시</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
