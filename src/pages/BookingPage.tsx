
import { useState, useEffect } from 'react';
import { Box, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Grid, List, ListItem, ListItemText, Typography, CircularProgress, Button } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { AxiosError } from 'axios';
import { getSlots, bookSlot, type AppointmentType, type Slot } from '../http/slots.service';

const formatDate = (value: Dayjs) => value.format('YYYY-MM-DD');

function BookingPage() {
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('EVALUACION');
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(dayjs()));
  const [slots, setSlots] = useState<Slot[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchSlots = async () => {
      setIsLoading(true);
      try {
        const slots = await getSlots(selectedDate, appointmentType);
        setSlots(slots);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSlots();
  }, [selectedDate, appointmentType]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAppointmentType(event.target.value as AppointmentType);
  };

  const handleDateChange = (value: Dayjs | null) => {
    if (!value) return;
    setSelectedDate(formatDate(value));
  };

  const handleBookSlot = async (slot: Slot) => {
    console.log(slot);
    try {
      await bookSlot(slot, appointmentType);
      alert('Cita reservada exitosamente');
      const updatedSlots = await getSlots(selectedDate, appointmentType);
      setSlots(updatedSlots);
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error(error.response?.data);
      } else {
        console.error(error);
      }
    }
  }

  return (
    <Box py={8}>
      <Typography variant="h4" sx={{mb: 2}}>Agenda tu cita</Typography>
      <Grid container spacing={2} sx={{border: '1px solid #ccc', borderRadius: '8px', p: 2}}>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl>
            <FormLabel id="appointment-type">Seleccione el tipo de cita</FormLabel>
            <RadioGroup
              aria-labelledby="appointment-type"
              name="appointment-type"
              value={appointmentType}
              onChange={handleChange}
            >
              <FormControlLabel value="EVALUACION" control={<Radio />} label="Evaluación" />
              <FormControlLabel value="TRATAMIENTO" control={<Radio />} label="Tratamiento" />
            </RadioGroup>
          </FormControl>
          <Typography variant="body1" sx={{mt: 3, color: 'rgba(0, 0, 0, 0.6)'}}>Seleccione la fecha</Typography>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar onChange={handleDateChange} sx={{margin: '0'}} />
          </LocalizationProvider>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="body1" sx={{color: 'rgba(0, 0, 0, 0.6)'}}>Horarios disponibles</Typography>
          {isLoading ? <CircularProgress /> : <List> {slots.map((slot) => (
            <ListItem key={slot.start} sx={{border: '1px solid #ccc', borderRadius: '8px', mb: 2}}>
              <ListItemText>
                <Typography variant="body1">{dayjs(slot.start).format('HH:mm')}</Typography>
              </ListItemText>
              <Button variant="contained" sx={{textTransform: 'none'}} onClick={() => handleBookSlot(slot)}>Reservar</Button>
            </ListItem>
          ))}
          </List>}
        </Grid>
      </Grid>
    </Box>
  )
}

export default BookingPage