import { app } from './app'
import { env } from '@/common/infrastructure/env'

app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`)
  console.log('API documentation is available at /docs')
})
