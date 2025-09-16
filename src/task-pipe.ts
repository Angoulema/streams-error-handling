import * as fs from 'fs';
import * as path from 'path';
import { Transform } from 'stream';
import { transform } from './transform';

const filePath = path.join(__dirname, 'files', 'table-file.csv');

const readableStream = fs.createReadStream(filePath, { encoding: 'utf-8' });

const writableStream = fs.createWriteStream(path.join(__dirname, 'files', 'output-pipe.json'), { encoding: 'utf-8' });

const transformStream = new Transform({
  transform
})

readableStream.pipe(transformStream).pipe(writableStream);