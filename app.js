export default (express, bodyParser, createReadStream, crypto, http) => {
  const app = express();

  app.use(bodyParser.urlencoded({ extended: false }));
  app.use(bodyParser.text());
  app.use(bodyParser.json());

  app.use((req, res, next) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,OPTIONS,DELETE');
    res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, ngrok-skip-browser-warning');

    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }

    next();
  });

  app.get('/login/', (req, res) => {
    res.send('anatoliy409453');
  });

  app.get('/code/', (req, res) => {
    createReadStream(import.meta.url.substring(7)).pipe(res);
  });

  app.get('/sha1/:input/', (req, res) => {
    const hash = crypto
      .createHash('sha1')
      .update(req.params.input)
      .digest('hex');

    res.send(hash);
  });

  const reqHandler = (req, res) => {
    const addr = req.query.addr || req.body?.addr;

    if (!addr) {
      return res.status(400).send('');
    }

    http.get(addr, response => {
      let data = '';

      response.on('data', chunk => {
        data += chunk;
      });

      response.on('end', () => {
        res.send(data);
      });

      response.on('error', () => {
        res.status(500).send('');
      });
    }).on('error', () => {
      res.status(500).send('');
    });
  };

  app.get('/req/', reqHandler);
  app.post('/req/', reqHandler);

  app.use((req, res) => {
    res.send('anatoliy409453');
  });

  return app;
};
