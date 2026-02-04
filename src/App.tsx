import './App.css'
import { Box, Button, Container, Pagination } from '@mui/material'
import Logo from './assets/Ignite simbol.svg'
import EntradasIcon from './assets/IconEntries.svg'
import SaidasIcon from './assets/IconOutPuts.svg'
import TotalIcon from './assets/IconTotal.svg'
import ComponentCard from './components/card';
import SearchButton from './components/SearchButton'
import LineGrid from './components/linegrid'
import DarkInput from './components/Input'
function App() {

  return (
    <Box>
      {/* BACKGROUND*/}
      <Box>
        <Box sx={{
          backgroundColor: '#202024',
          minHeight: '100vh',
          margin: 0
        }}
        >
          <Box sx={{
            backgroundColor: '#121214',
            maxWidth: '100%',
            height: '13.25rem',
            margin: 0
          }}
          >
            {/* COMPONENTES*/}
            {/* Header */}
            <Container maxWidth="lg" sx={{ pt: 3 }}>
              <Box sx={{ display: 'flex', flexdirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', direction: 'row', gap: '0.5rem' }}>
                  <img src={Logo} alt='Teste' />
                  <h2 style={{ color: '#FFFFFF' }}>Finance</h2>
                </Box>
                <Button variant="contained" href="#contained-buttons"
                  sx={{ textTransform: 'none', height: '2.5rem' }}
                  style={{ color: '#FFFFFF', backgroundColor: '#00B37E' }}>Nova Transação</Button>
              </Box>
              {/* Dashboard*/}
              <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', paddingTop: '1.75rem' }}>
                <ComponentCard title='Entradas' image={EntradasIcon} value='17.400,00' color='#323238'></ComponentCard>
                <ComponentCard title='Saídas' image={SaidasIcon} value='1.2459,00' color='#323238'></ComponentCard>
                <ComponentCard title='Total' image={TotalIcon} value='16.141.00' color='#015F43'></ComponentCard>
              </Box>
              {/* Campo de pesquisa e botão de envio*/}
              <Box sx={{ paddingTop: '2rem', display: 'flex', flexDirection: 'row', gap: '1rem' }}>
                <DarkInput title='Busque uma transação'></DarkInput>
                <SearchButton></SearchButton>
              </Box>
              {/* linhas do grid*/}
              <Box paddingY='1rem'>
                <LineGrid name='Desenvolvimento de site' valor={456.98} category='Casa' data='11/11/2004'></LineGrid>
                <LineGrid name='Desenvolvimento de site' valor={-233.34} category='Casa' data='11/11/2004'></LineGrid>
                <LineGrid name='Desenvolvimento de site' valor={456.98} category='Casa' data='11/11/2004'></LineGrid>
                <LineGrid name='Desenvolvimento de site' valor={-233.34} category='Casa' data='11/11/2004'></LineGrid>
                <LineGrid name='Desenvolvimento de site' valor={456.98} category='Casa' data='11/11/2004'></LineGrid>
                <LineGrid name='Desenvolvimento de site' valor={-233.34} category='Casa' data='11/11/2004'></LineGrid>
              </Box>
              <Box>
                <Pagination count={4} variant="outlined" shape="rounded" page={1} siblingCount={0} boundaryCount={0} sx={{
                  '& .MuiPaginationItem-root': {
                    color: '#8D8D99',
                    borderColor: '#323238',
                    backgroundColor: '#323238'
                  },
                  '& .MuiPaginationItem-root.Mui-selected': {
                    backgroundColor: '#00B37E',
                    color: '#E1E1E6',
                  },
                  '& .MuiPaginationItem-root.Mui-selected:hover': {
                    backgroundColor: '#00875F',
                  },
                }} />
              </Box>
            </Container>
          </Box>
        </Box>
      </Box >
    </Box >
  );


}

export default App