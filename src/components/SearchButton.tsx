import { Button } from '@mui/material'
import { useState } from 'react'
import PesquisaIcon from '../assets/IconPesquisa.svg'
import PesquisaIconHover from '../assets/IconPesquisaHover.svg'

export default function SearchButton() {
    const [hover, setHover] = useState(false)

    return (
        <Button
            variant="outlined"
            startIcon={
                <img
                    src={hover ? PesquisaIconHover : PesquisaIcon}
                    alt=""
                    width={20}
                    height={20}
                />
            }
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            sx={{
                backgroundColor: '#202024',
                borderColor: '#00B37E',
                color: hover ? '#FFFFFF' : '#00B37E',
                textTransform: 'none',
                width: '8rem',

                '&:hover': {
                    backgroundColor: '#00875F',
                    borderColor: '#00875F',
                },

                '& .MuiButton-startIcon img': {
                    display: 'block',
                },
            }}>
            Buscar
        </Button>
    )
}
