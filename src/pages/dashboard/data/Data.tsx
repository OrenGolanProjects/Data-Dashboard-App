import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import LinearProgress from '@mui/material/LinearProgress';
import { useDemoData } from '@mui/x-data-grid-generator';

const Data = () => {
  const { data } = useDemoData({
    dataSet: 'Commodity',
    rowLength: 1000,
    maxColumns: 15,
  });
  return (
    <>
      <h1>Data</h1>
      <p>
        The bestest of data avaible here! Click on the grid to see the data.
      </p>
      <div style={{ height: '600px', width: '100%' }}>
        <DataGrid
          slots={{
            loadingOverlay: LinearProgress,
          }}
          loading={!data}
          {...data}
        />
      </div>
    </>
  );
};

export default Data;
