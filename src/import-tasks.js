import fs from 'node:fs'
import assert from 'node:assert'
import { parse } from 'csv-parse'

const csvPath = new URL('./tasks.csv', import.meta.url)

;(async () => {

  const parser = fs.createReadStream(csvPath).pipe(
    parse({
      from_line: 2, // Pula a primeira linha
    })
  )

  let count = 0

  process.stdout.write('start\n')

  for await (const record of parser) {
    const [title, description] = record

    try {
      const res = await fetch('http://localhost:8080/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(`${res.status} - ${errorText}`)
      }

      process.stdout.write(`${++count} Enviado: ${title}\n`)
    } catch (error) {
      process.stdout.write(`${count + 1} Erro ao enviar "${title}": ${error.message}\n`)
    }
  }

  process.stdout.write('...done\n')

  // Verifica se foram 5 tasks (baseado no CSV)
  assert.strictEqual(count, 5)
})()
