import { z } from 'zod';
import { Gender, type NewPatient } from './types.ts';

const NewPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.iso.date(),
    ssn: z.string(),
    gender: z.enum(Gender),
    occupation: z.string()
  });

export const parseNewPatient = (object: unknown): NewPatient => {
  return NewPatientSchema.parse(object);
};