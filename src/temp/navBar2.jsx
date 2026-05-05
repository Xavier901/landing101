import React from 'react'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';



const Search=styled('div')( ({theme})=>({
  position:'relative',
  borderRadius:theme.shape.borderRadius,
  backgroundColor:alpha(theme.palette.common.white,0.15),
  '&:hover':{
    backgroundColor:alpha(theme.palette.common.white,0.25),
  },
  marginLeft:0,
  width:'100%',
  
}));
const SearchIconWrapper=styled('div')(({theme})=>({
    padding:theme.spacing(0,2),
    height:'100%',
    position:'absolute',
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    pointerEvents:'none',
      
}));

const StyledInputBase=styled(InputBase)(({theme})=>({
  color:'inherit',
  width:'100%',
  '& .MuiInputBase-input':{
   padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '12ch',
      '&:focus': {
        width: '20ch',
      },
    },
  },

}));



function NavBar2() {
  return (
     <Box sx={{flexGrow:1}}>
      <AppBar position ='static'>
          <Toolbar>
            <IconButton   size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{mr:2}}>
              <MoreVertIcon/>
            </IconButton>
            <Typography     variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
         >
              LOGO
            </Typography>
            <Box>
                <Search>
                  <SearchIconWrapper>
                       <SearchIcon/>
                  </SearchIconWrapper>
                  <StyledInputBase   placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
           />
              </Search>
            </Box>
          </Toolbar>
      </AppBar>
    </Box>
  )
}

export default NavBar2



