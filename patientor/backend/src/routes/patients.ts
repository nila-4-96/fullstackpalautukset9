import { z } from 'zod';
import express from 'express';
import patientService from '../services/patientService.ts';
import { parseNewPatient } from '../utils.ts';

const router = express.Router();

router.get('/', (_req, res) => {
  const data = patientService.getNonSensitiveEntries();
  res.send(data);
});

router.post('/', (req, res) => {
  try {
    const newPatientEntry = parseNewPatient(req.body);
    const addedPatient = patientService.addPatient(newPatientEntry);
    res.json(addedPatient);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      res.status(400).send({ error: error.issues });
    } else {
      res.status(400).send({ error: 'unknown error' });
    }
  }
});

export default router;