import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Badge from '@mui/material/Badge'
import EmailIcon from '@mui/icons-material/Email';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Box from '@mui/material/Box';


function SearchBar() {
  return (
    <>
    <AppBar position='static'>
          <Toolbar>
            <IconButton  
                color='inherit'
                sx={{mr:2}}>
                <MenuIcon/>
            </IconButton>
            <Typography 
              variant='h6'
            >
              LOGO
            </Typography>
{/* Search boax area */}
            <Box  >
                <TextField placeholder='search here...'/>
                <SearchIcon />
            </Box>


{/* Menu area */}
            <Box sx={{flexGrow:1, display:'inline-flex', flexDirection:'row-reverse'}}>
              <Box >
                   <IconButton color='inherit'>
                  <Badge badgeContent={4} color='error'>
                      <EmailIcon/>
                  </Badge>
                </IconButton>

                <IconButton color='inherit'>
                  <Badge color='error' badgeContent={6}>
                      <NotificationsIcon/>
                  </Badge>
                </IconButton>
                <IconButton color='inherit'>
                  <AccountCircleIcon/>
                </IconButton>

                
                  <IconButton >
                    <MoreVertIcon/>
                  </IconButton>
                

              </Box>
            </Box>
            

          </Toolbar>
      </AppBar>

    </>
  )
}

export default SearchBar

