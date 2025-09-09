import React from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import { Button, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import scss from './Footer.module.scss';
import { Paper } from '@mui/material';

const Footer = () => {
  const { data: session } = useSession();
  const theme = useTheme();

  //   Styled link component
  const FooterLink = styled(Link)`
    color: ${theme.palette.text.secondary};
  `;

  return (
    <footer className={scss.footer}>
      <Paper sx={{ width: '100%' }} color={'#262626'}>
        <ul role='menu'>
          <li>
            <FooterLink href='/'>Home</FooterLink>
          </li>
          <li>
            <FooterLink href='/dashboard/data'>Data</FooterLink>
          </li>
          <li>
            <FooterLink href='/dashboard/profile'>Profile</FooterLink>
          </li>
          <li>
            <FooterLink href='/dashboard/settings'>Settings</FooterLink>
          </li>
          <li>
            <FooterLink href={'/#termsandconditions'}>
              Terms & Conditions
            </FooterLink>
          </li>
          <li>
            <FooterLink href='/#accessibilitystatement'>
              Accessibility Statement
            </FooterLink>
          </li>
          <li>
            <Button
              variant={'text'}
              color={session ? 'error' : 'success'}
              onClick={() => (session ? signOut() : signIn())}
            >
              {session ? 'Sign Out' : 'Sign In'}
            </Button>
          </li>
        </ul>
      </Paper>
    </footer>
  );
};

export default Footer;
