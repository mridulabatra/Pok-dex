import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
} from '@mui/material';
import {
  Home as HomeIcon,
  ViewList as ListIcon,
  ChevronLeft as ChevronLeftIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { tss } from './tss';

const DRAWER_WIDTH = 240;

const menuItems = [
  { path: '/', label: 'Home', icon: <HomeIcon /> },
  { path: '/list', label: 'List', icon: <ListIcon /> },
];

export const LayoutWrapper = () => {
  const { classes } = useStyles();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  return (
    <Box className={classes.rootLayout}>
      <IconButton
        color="inherit"
        aria-label="open drawer"
        onClick={handleDrawerToggle}
        edge="start"
        className={classes.menuButton}
      >
        <MenuIcon />
      </IconButton>
      <Drawer
        variant="temporary"
        open={open}
        onClose={handleDrawerToggle}
        classes={{
          paper: classes.drawerPaper,
        }}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <Box className={classes.drawerHeader}>
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeftIcon />
          </IconButton>
        </Box>
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.path}
              selected={location.pathname === item.path}
              onClick={() => {
                navigate(item.path);
                setOpen(false);
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box component="main" className={classes.content}>
        <Outlet />
      </Box>
    </Box>
  );
};

const useStyles = tss.create(() => ({
  rootLayout: {
    display: 'flex',
    minHeight: '100vh',
  },
  drawerPaper: {
    width: DRAWER_WIDTH,
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '0 8px',
    minHeight: '64px',
    justifyContent: 'flex-end',
  },
  content: {
    flexGrow: 1,
    padding: '24px',
  },
  menuButton: {
    position: 'fixed',
    left: '16px',
    top: '16px',
    zIndex: 1200,
  },
}));

export default LayoutWrapper;
