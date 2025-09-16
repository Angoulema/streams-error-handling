import { Transform, TransformCallback } from 'node:stream';
import { TableFile } from './types';

export function transform( this: Transform, chunk: any, encoding: BufferEncoding, callback: TransformCallback): void {
    const data: string[][] = chunk.toString().split('\n').map((line: string) => line.split(','));
    const headers = data[0]?.map(header => header.replace(/\r$/, '').trim());
    if (!headers) {
      callback(new Error('No headers found in CSV data'));
      return;
    }

    const rows = data.slice(1).map(row => row.map(cell => cell.replace(/\r$/, '').trim()));
  
    const result: Omit<TableFile, 'Year'>[] = rows.map(row => {
      const obj: Omit<TableFile, 'Year'> = row.reduce((acc, value, index) => {
        const currentHeader = headers[index];
        if (!currentHeader) return acc;
        if (Object.keys(acc).includes(currentHeader)) {
          acc[currentHeader as keyof Omit<TableFile, 'Year'>] = value;
        }
        return acc;
      }, { Name: '', House: '' } as Omit<TableFile, 'Year'>);
      return obj;
    });

    this.push(JSON.stringify(result, null, 2));
    callback();
  }
