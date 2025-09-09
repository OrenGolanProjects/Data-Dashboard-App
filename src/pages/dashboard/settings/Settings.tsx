import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  Switch,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { FormGroup } from '@mui/material';

const Settings = () => {
  const [showRevenue, setShowRevenue] = useState(false);
  const [showProfit, setShowProfit] = useState(false);
  const [showOreders, setShowOreders] = useState(false);
  const [showCustomers, setShowCustomers] = useState(false);

  const handleRevenueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowRevenue(event.target.checked);
  };
  const handleProfitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowProfit(event.target.checked);
  };
  const handleOrderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowOreders(event.target.checked);
  };
  const handleCustomerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setShowCustomers(event.target.checked);
  };
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Form submitted');
    // TODO: Set submitted data
  };

  return (
    <>
      <h1>Settings Page</h1>
      <Box>
        <Typography variant='h4' gutterBottom>
          Dashboard Features
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl component='fieldset'>
                <FormGroup>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={showRevenue}
                        onChange={handleRevenueChange}
                      />
                    }
                    label='Revenue'
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={showProfit}
                        onChange={handleProfitChange}
                      />
                    }
                    label='Profit'
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={showOreders}
                        onChange={handleOrderChange}
                      />
                    }
                    label='Orders'
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={showCustomers}
                        onChange={handleCustomerChange}
                      />
                    }
                    label='Customers'
                  />
                </FormGroup>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Button type='submit' variant='contained' color='primary'>
                Save Changes
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
};

export default Settings;
