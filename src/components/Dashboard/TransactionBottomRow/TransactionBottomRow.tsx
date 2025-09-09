import React from 'react';
import { Grid } from '@mui/material';
import { Paper } from '@mui/material';
import DataChart from '@/components/DataChart';
import scss from './TransactionBottomRow.module.scss';
import {
  doughnutChartData1,
  doughnutChartData2,
  doughnutChartData3,
  doughnutChartData4,
} from '@/components/mockData';

const TransactionBottomRow = () => {
  return (
    <Grid className={scss.bottomRow}>
      <Grid>
        <Paper className={scss.dataCard}>
          <p>User Types Distribution</p>
          <DataChart type={'doughnut'} data={doughnutChartData1} />
        </Paper>
      </Grid>
      <Grid>
        <Paper className={scss.dataCard}>
          <p>Device Usage Analytics</p>
          <DataChart type={'doughnut'} data={doughnutChartData2} />
        </Paper>
      </Grid>
      <Grid>
        <Paper className={scss.dataCard}>
          <p>Payment Methods Breakdown</p>
          <DataChart type={'doughnut'} data={doughnutChartData3} />
        </Paper>
      </Grid>
      <Grid>
        <Paper className={scss.dataCard}>
          <p>Regional Distribution</p>
          <DataChart type={'doughnut'} data={doughnutChartData4} />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default TransactionBottomRow;
