const { generateModel } = require('fake-data-generator')

module.exports = function(app) {
  const model = {
    config: {
      locale: 'en',
    },
    model: {
      type: 'Object',
      value: {
        id: {
          type: 'randomNumberBetween',
          value: [1, 2500000],
        },
        name: {
          type: 'faker',
          value: 'lorem.sentence',
        },
        articles: {
          type: 'Array',
          options: {
            size: 0,
          },
          value: {
            type: 'Object',
            value: {},
          },
        },
        issue: {
          type: 'prepend',
          options: {
            text: '#',
          },
          value: {
            type: 'randomNumberBetween',
            value: [1, 2500],
          },
        },
        publisher: {
          type: 'faker',
          value: 'lorem.paragraph',
        },
      },
    },
  }

  const magazines = generateModel({
    amountArg: 40,
    modelArg: model,
    inputType: 'object',
    outputType: 'object',
  })

  app.get('/api/magazines', (req, res) => {
    res.json(magazines)
  })

  app.get('/api/magazines/:id', (req, res) => {
    const magazine = magazines.find(a => a.id.toString() === req.params.id)
    const index = magazines.indexOf(magazine)

    res.json(magazines[index])
  })

  app.patch('/api/magazines/:id', (req, res) => {
    const { body } = req
    const magazine = magazines.find(a => a.id.toString() === req.params.id)
    const index = magazines.indexOf(magazine)

    if (index >= 0) {
      magazine.name = body.name
      magazine.editorial = body.editorial
      magazine.issue = body.issue
      magazine.publisher = body.publisher
      magazines[index] = magazine
    }

    res.json(magazine)
  })

  app.put('/api/magazines/:id', (req, res) => {
    const { body } = req
    const magazine = magazines.find(a => a.id.toString() === req.params.id)
    const index = magazines.indexOf(magazine)

    if (index >= 0) {
      magazine.name = body.name
      magazine.editorial = body.editorial
      magazine.issue = body.issue
      magazine.publisher = body.publisher
      magazines[index] = magazine
    }

    res.json(magazine)
  })

  app.delete('/api/magazines/:id', (req, res) => {
    const magazine = magazines.find(a => a.id.toString() === req.params.id)
    const index = magazines.indexOf(magazine)

    if (index >= 0) magazines.splice(index, 1)

    res.status(202).send()
  })

  app.post('/api/magazines', (req, res) => {
    const id = magazines[magazines.length - 1].id + 1
    const { body } = req

    const magazine = {
      id,
      name: body.name,
      editorial: body.editorial,
      issue: body.issue,
      publisher: body.publisher,
    }

    magazines.push(magazine)

    res.status(201).send(magazine)
  })
}
