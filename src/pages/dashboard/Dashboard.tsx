import React from 'react';
import { Box, Grid } from '@mui/material';
import DataRibbon from '@/components/Dashboard/DataRibbon';
import TransactionsPerDay from '@/components/Dashboard/TransactionsPerDay';
import TransactionBottomRow from '@/components/Dashboard/TransactionBottomRow';

const Dashboard = () => {
  return (
    <>
      <Box>
        <Grid>
          {/* Data Ribbon - showing numerical stats*/}
          <DataRibbon />
          {/* Transactions Per Day - graph - numeric cards */}
          <TransactionsPerDay />
          {/* Transaction Bottom row - Double doughnut chart*/}
          <TransactionBottomRow />
        </Grid>
      </Box>
    </>
  );
};

export default Dashboard;
