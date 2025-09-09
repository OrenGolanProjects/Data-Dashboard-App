import * as React from 'react';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { IconButton, Typography, useTheme } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

export type ThemToggleButtonProps = {
  ColorModeContext: React.Context<{ toggleColorMode: () => void }>;
};

const ThemeToggleButton = (props: ThemToggleButtonProps) => {
  const mobileCheck = useMediaQuery('(min-width: 500px)');

  const {
    ColorModeContext = React.createContext({ toggleColorMode: () => {} }),
  } = props;

  const colorMode = React.useContext(ColorModeContext);
  const theme = useTheme();

  return (
    <>
      {mobileCheck && <Typography>{theme.palette.mode} mode</Typography>}
      <IconButton
        sx={{ mr: 2 }}
        title={theme.palette.mode + ' mode'}
        aria-label={theme.palette.mode + ' mode button'}
        onClick={colorMode.toggleColorMode}
        color='inherit'
      >
        {theme.palette.mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
      </IconButton>
    </>
  );
};

export default ThemeToggleButton;
