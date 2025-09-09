import React from 'react';
import SideMenu from './SideMenu';

export default {
  title: 'Component/SideMenu',
  children: SideMenu,
};

const Template = () => {
  return <SideMenu />;
};

const props = {
  defaultProps: () => ({}),
};

export const SideMenuStory: any = Template.bind({});
const defaultProps = props.defaultProps();
SideMenuStory.storyName = 'Default';
SideMenuStory.args = {
  ...defaultProps,
};
