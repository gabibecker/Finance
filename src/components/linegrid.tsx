import { Box} from "@mui/material";

export default function LineGrid(props: any) {
    const valor = props.valor
    const Componente = valor >= 0 ? ValorPositivo : ValorNegativo

    function ValorPositivo() {
        return (
            <Box sx={{height:'100%', background: '#29292E', display:'flex', flexDirection: 'row', marginTop: '0.5rem', justifyContent:'space-between', paddingX:'2rem'}}>
                <p style={{color: '#C4C4CC'}}>{props.name}</p>
                <p style={{color: '#00B37E'}}>R$ {props.valor}</p>
                <p style={{color: '#C4C4CC'}}>{props.category}</p>
                <p style={{color: '#C4C4CC'}}>{props.data}</p>
            </Box>
        )
    }

    function ValorNegativo() {
        return (
            <Box sx={{height:'100%', background: '#29292E', display:'flex', flexDirection: 'row', marginTop: '0.5rem', justifyContent:'space-between', paddingX:'2rem'}}>
                <p style={{color: '#C4C4CC'}}>{props.name}</p>
                <p style={{color: '#F75A68'}}>- R$ {Math.abs(props.valor)}</p>
                <p style={{color: '#C4C4CC'}}>{props.category}</p>
                <p style={{color: '#C4C4CC'}}>{props.data}</p>
            </Box>
        )
    }

    return (
        <Componente/>
    )
}