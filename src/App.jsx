// src/App.jsx
import { useState } from 'react';
import './App.css';
import PokemonSearch from './PokemonSearch';
import CharacterList from './CharacterList';
import DataLoader from './DataLoader';
import CharacterLoader from './CharacterLoader';
import { Container, Nav } from 'react-bootstrap';

function App() {
  const [activeTab, setActiveTab] = useState('pokemon');

  return (
    <div className="App">
      <Container className="mt-4">
        <Nav variant="tabs" className="mb-4">
          <Nav.Item>
            <Nav.Link 
              active={activeTab === 'pokemon'} 
              onClick={() => setActiveTab('pokemon')}
            >
              Tarea: Buscador Pokémon
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link 
              active={activeTab === 'starwars'} 
              onClick={() => setActiveTab('starwars')}
            >
              Ejercicios Star Wars
            </Nav.Link>
          </Nav.Item>
        </Nav>

        {activeTab === 'pokemon' && <PokemonSearch />}
        
        {activeTab === 'starwars' && (
          <>
            <h1 className="text-center mb-4">Personajes de Star Wars</h1>
            <CharacterList />
            
            <hr className="my-5" />
            
            <h2 className="text-center mb-4">Carga de Planetas</h2>
            <DataLoader />
            
            <hr className="my-5" />
            
            <h2 className="text-center mb-4">Carga de Personajes Dinámica</h2>
            <CharacterLoader />
          </>
        )}
      </Container>
    </div>
  );
}

export default App;
