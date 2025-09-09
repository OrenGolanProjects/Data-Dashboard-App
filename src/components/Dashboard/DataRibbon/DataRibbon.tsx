import { Grid } from '@mui/material';
import DataCard from '../DataCard';
import scss from './DataRibbon.module.scss';

const DataRibbon = () => {
  return (
    <Grid className={scss.dataRibbon}>
      <Grid>
        <DataCard
          title='Total Sales'
          value='462'
          description='The totals of all DataSoft products in the current financial year'
        />
      </Grid>
      <Grid>
        <DataCard
          title='Total Value'
          value='$25,732.53'
          description='The total value of all DataSoft products in the current financial year'
        />
      </Grid>
      <Grid>
        <DataCard
          title='Total Profit'
          value='$12,345.67'
          description='The total profit of all DataSoft products in the current financial year'
        />
      </Grid>
      <Grid>
        <DataCard
          title='Total Profit Margin'
          value='12.5%'
          description='The total profit margin of all DataSoft products in the current financial year'
        />
      </Grid>
    </Grid>
  );
};
export default DataRibbon;
