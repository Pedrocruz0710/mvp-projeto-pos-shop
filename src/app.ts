import express from 'express';
import path from 'node:path';
import { routes } from './web/routes';

export const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'web', 'views'));
app.use(express.static(path.join(__dirname, 'web', 'public')));
app.use(routes);
