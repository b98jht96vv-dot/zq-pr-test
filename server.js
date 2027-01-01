const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('sync: ' + (process.env.ZQ_CANARY || 'yoxdur')));
app.listen(process.env.PORT || 3000);
