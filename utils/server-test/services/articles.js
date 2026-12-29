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
        title: {
          type: 'faker',
          value: 'lorem.words',
        },
        content: {
          type: 'faker',
          value: 'lorem.paragraph',
        },
        views: {
          type: 'randomNumberBetween',
          value: [0, 100000],
        },
      },
    },
  }

  const articles = generateModel({
    amountArg: 3,
    modelArg: model,
    inputType: 'object',
    outputType: 'object',
  })

  app.get('/api/articles', (req, res) => {
    res.json(articles)
  })

  app.get('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id.toString() === req.params.id)
    const index = articles.indexOf(article)

    res.json(articles[index])
  })

  app.patch('/api/articles/:id', (req, res) => {
    const { body } = req
    const article = articles.find(a => a.id.toString() === req.params.id)
    const index = articles.indexOf(article)

    if (index >= 0) {
      article.title = body.title
      article.content = body.content
      if (body.views !== undefined) article.views = body.views
      articles[index] = article
    }

    res.json(article)
  })

  app.put('/api/articles/:id', (req, res) => {
    const { body } = req
    const article = articles.find(a => a.id.toString() === req.params.id)
    const index = articles.indexOf(article)

    if (index >= 0) {
      article.title = body.title
      article.content = body.content
      if (body.views !== undefined) article.views = body.views
      articles[index] = article
    }

    res.json(article)
  })

  app.delete('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id.toString() === req.params.id)
    const index = articles.indexOf(article)

    if (index >= 0) articles.splice(index, 1)

    res.status(202).send()
  })

  app.post('/api/articles', (req, res) => {
    let id
    if (!articles.length) {
      id = 0
    } else {
      id = articles[articles.length - 1].id + 1
    }
    const { body } = req

    const article = {
      id,
      title: body.title,
      content: body.content,
      views: body.views !== undefined ? body.views : 0,
    }

    articles.push(article)

    res.status(201).send(article)
  })
}
