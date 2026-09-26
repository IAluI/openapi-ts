import dayjs from 'dayjs';
import { z } from 'zod';

export const dayjsSchema = z.custom<dayjs.Dayjs>(
  (value: unknown) => dayjs.isDayjs(value) && value.isValid(),
);

export const datetimeCodec = (params?: { local?: boolean; offset?: boolean }) =>
  z.codec(dayjsSchema, z.iso.datetime(params), {
    decode: (date) => date.toISOString(),
    encode: (dateStr) => dayjs(dateStr).tz(),
  });

export const dateCodec = () =>
  z.codec(dayjsSchema, z.iso.date(), {
    decode: (date) => date.format('YYYY-MM-DD'),
    encode: (dateStr) => dayjs.utc(dateStr),
  });

export const timeCodec = () =>
  z.codec(dayjsSchema, z.iso.time(), {
    decode: (date) => date.format('HH:mm:ss.SSS'),
    encode: (timeStr) => dayjs.utc(`1970-01-01T${timeStr}Z`),
  });
