import { Box, Card, CardMedia, Typography } from "@mui/material";

export default function CardResults(props: any) {
    return <Card sx={{ width: '22rem', height: '8.56rem', backgroundColor: props.color }}>
        <Box sx={{ paddingY: '2rem', paddingX: '2.5rem', display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
            <Box sx={{ justifyContent: 'space-between', display: "flex", flexDirection: 'row' }}>
                <Typography style={{ color: '#C4C4CC', fontSize: '1rem' }}>{props.title}</Typography>
                <CardMedia
                    component="img"
                    image={props.image}
                    alt="Imagem do card"
                    sx={{
                        width: "1.62rem",
                        height: "1.62rem"
                    }}
                />
            </Box>
            <Typography style={{ color: '#E1E1E6', fontSize: '2.25rem', fontWeight:'bold'}}>R$ {props.value}</Typography>
        </Box>
    </Card>
}
