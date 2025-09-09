import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Avatar,
  TextField,
  Button,
} from '@mui/material';
import { useSession } from 'next-auth/react';
import { FormControlLabel } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';

const Profile = () => {
  const { data: session } = useSession();
  const names = session?.user?.name?.split(' ') || [];
  const firstName = names[0] || '';
  const lastName = names.length > 1 ? names[names.length - 1] : '';
  const email = session?.user?.email || '';

  const [formData, setFormData] = useState({
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: '',
    confirmPassword: '',
    receiveEmails: false,
  });

  const handleFormChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === 'receiveEmails' ? checked : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(formData);
  };

  return (
    <>
      <h1>Profile Page</h1>
      <Box>
        <Typography variant='h6' sx={{ paddingBottom: 4 }}>
          Hey {session ? session.user?.name : 'User'}, welcome to your profile
        </Typography>
        <Paper sx={{ padding: '1rem 2rem' }}>
          <Grid justifyContent={'center'}>
            <Grid item xs={12} md={6}>
              <Box
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <Avatar
                  sx={{
                    height: 100,
                    width: 100,
                    marginBottom: 4,
                  }}
                  src={session?.user?.image as string}
                />
              </Box>
              <form
                onSubmit={handleSubmit}
                style={{ maxWidth: 600, margin: '0 auto' }}
              >
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      label='First Name'
                      name='firstName'
                      value={formData.firstName}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label='Last Name'
                      name='lastName'
                      value={formData.lastName}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label='Email'
                      name='email'
                      value={formData.email}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label='Password'
                      name='password'
                      value={formData.password}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid>
                    <TextField
                      label='Confirm Password'
                      name='confirmPassword'
                      value={formData.confirmPassword}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name='receiveEmails'
                          checked={formData.receiveEmails}
                          onChange={handleFormChange}
                          color='primary'
                        />
                      }
                      label='Recive sales analytics emails'
                    />
                  </Grid>

                  <Grid item xs={12} sx={{ marginBottom: 4 }}>
                    <Button type='submit' variant='contained' color='primary'>
                      Save Changes
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </>
  );
};

export default Profile;
