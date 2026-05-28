'use client'

import { ArrowForward, Key, PasswordOutlined, RemoveRedEyeOutlined } from "@mui/icons-material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { Button, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Input from "@mui/material/Input";
import InputAdornment from "@mui/material/InputAdornment";
import InputLabel from "@mui/material/InputLabel";
import { useState } from "react";
import KeyOutlinedIcon from '@mui/icons-material/KeyOutlined';
import VisibilityIcon from '@mui/icons-material/Visibility';




export default function Login() {
    const [visiblePassword, setVisiblePassword] = useState(false)
    return (
        
        <Box component={"section"} sx={{ display:"flex", justifyContent:"center", height:"100vh", alignItems:"center"}} >
            <Box component="form" sx={{width:"25%",}}
            >
                <Typography variant="h5" sx={{textAlign:"center"}}>Acessar Sua Conta</Typography>
                <Input
                    id={`login`}
                    placeholder="Login"
                    startAdornment={
                        <InputAdornment position="start">
                            <AccountCircle />
                        </InputAdornment>
                    }
                    sx={{ width: "100%" }}
                />
                <Input startAdornment={
                        <InputAdornment position="start">
                            <KeyOutlinedIcon />
                        </InputAdornment>}
                    id={`senha`}
                    placeholder="Senha"
                    sx={{ width: "100%" }}
                    type={visiblePassword?"text":"password"}
                    endAdornment ={
                        <InputAdornment position="end" onClick={() => setVisiblePassword(!visiblePassword)} sx={{cursor:"pointer"}}>
                            <VisibilityIcon />
                        </InputAdornment>
                    }
                    
                />
                <Button startIcon={<ArrowForward />} variant="contained" sx={{ width: "100%" }}>Entrar</Button>
            </Box>
        </Box>
    );
}