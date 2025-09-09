import { Card, Grid, Typography } from '@mui/material';
import React from 'react';
import { Paper, useTheme } from '@mui/material';
import DataChart from '../../DataChart';
import { lineChartData } from '@/components/mockData';
import scss from './TransactionsPerDay.module.scss';

export type TransactionCardType = {
  title: string;
  value: string;
  changeValue: string;
};

const TransactionsPerDay = () => {
  const theme = useTheme();

  return (
    <Grid className={scss.wrapper}>
      <Paper className={scss.transactions}>
        <div className={scss.chart}>
          <Typography>Transactions Per Day</Typography>
          <DataChart type='line' data={lineChartData} />
        </div>
        <div className={scss.cardWrapper}>
          {/* First Card - Total Products */}
          <Card className={scss.card} variant={'outlined'}>
            <div className={scss.cardTitle}>
              <Typography>Total Products</Typography>
            </div>
            <div className={scss.cardValue}>
              <Typography>1.275</Typography>
              <Typography color={theme.palette.success.main} fontSize={14}>
                428.7%
              </Typography>
            </div>
          </Card>

          {/* Second Card - Buy-To-Sell */}
          <Card className={scss.card} variant={'outlined'}>
            <div className={scss.cardTitle}>
              <Typography>Buy-to-details</Typography>
            </div>
            <div className={scss.cardValue}>
              <Typography>4.40%</Typography>
              <Typography color={theme.palette.success.main} fontSize={14}>
                899.4%
              </Typography>
            </div>
          </Card>

          {/* Third Card - Refunds */}
          <Card className={scss.card} variant={'outlined'}>
            <div className={scss.cardTitle}>
              <Typography>Refunds</Typography>
            </div>
            <div className={scss.cardValue}>
              <Typography>0</Typography>
              <Typography color={theme.palette.success.main} fontSize={14}>
                0
              </Typography>
            </div>
          </Card>
        </div>
      </Paper>
    </Grid>
  );
};

export default TransactionsPerDay;
