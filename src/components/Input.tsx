import { TextField } from "@mui/material"

export default function Input(props:any){
    return(
        <TextField
                          label={props.title}
                          variant="outlined"
                          sx={{
                            flex: 2,
                            backgroundColor: '#121214',
                            //texto
                            '& .MuiInputBase-root': {
                              color: '#7C7C8A',
                            },
                            '& .MuiInputBase-root.Mui-focused': {
                              color: '#C4C4CC',
                            },
                            // label normal
                            '& .MuiInputLabel-root': {
                              color: '#7C7C8A',
                            },
                            // label focada
                            '& .MuiInputLabel-root.Mui-focused': {
                              color: '#C4C4CC',
                            },
                            // borda
                            '& .MuiOutlinedInput-root': {
                              '& fieldset': {
                                borderColor: '#323238',
                              },
                              '&:hover fieldset': {
                                borderColor: '#505059',
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#00B37E',
                              }
                            },
                            color: '#C4C4CC'
                          }}
                        />
    )
}