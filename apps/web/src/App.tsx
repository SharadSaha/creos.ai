import { Providers } from './app/Providers'
import { AppRouter } from './routes/AppRouter'

function App() {
  return (
    <Providers>
      <AppRouter />
    </Providers>
  )
}

export default App
