require('dotenv').config();
const express = require('express');
const cors = require('cors');
const supabase = require('./lib/supabase');

const appointmentsRouter = require('./routes/appointments');
const medicinesRouter = require('./routes/medicines');
const symptomRouter = require('./routes/symptom');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'swastech-backend' }));

app.use('/api/appointments', appointmentsRouter);
app.use('/api/medicines', medicinesRouter);
app.use('/api/symptom-check', symptomRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
