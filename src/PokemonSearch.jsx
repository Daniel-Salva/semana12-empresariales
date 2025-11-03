// src/PokemonSearch.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Container, 
  Form, 
  Card, 
  Row, 
  Col, 
  Spinner, 
  Badge,
  InputGroup
} from 'react-bootstrap';

function PokemonSearch() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [minWeight, setMinWeight] = useState('');
  const [maxWeight, setMaxWeight] = useState('');
  const [minHeight, setMinHeight] = useState('');
  const [maxHeight, setMaxHeight] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [types, setTypes] = useState([]);

  // Cargar todos los Pokémon al iniciar
  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        setLoading(true);
        // Obtener todos los Pokémon (primeros 151 para mejor rendimiento)
        const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151');
        
        // Obtener detalles de cada Pokémon
        const pokemonDetails = await Promise.all(
          response.data.results.map(async (pokemon) => {
            const details = await axios.get(pokemon.url);
            return {
              name: details.data.name,
              id: details.data.id,
              types: details.data.types.map(t => t.type.name),
              weight: details.data.weight,
              height: details.data.height,
              sprite: details.data.sprites.front_default,
              stats: details.data.stats
            };
          })
        );
        
        setAllPokemon(pokemonDetails);
        setFilteredPokemon(pokemonDetails);
        
        // Extraer tipos únicos
        const uniqueTypes = [...new Set(pokemonDetails.flatMap(p => p.types))];
        setTypes(uniqueTypes.sort());
        
        setLoading(false);
      } catch (error) {
        console.error('Error cargando Pokémon:', error);
        setLoading(false);
      }
    };

    fetchAllPokemon();
  }, []);

  // Filtrar en tiempo real cuando cambian los criterios de búsqueda
  useEffect(() => {
    let filtered = [...allPokemon];

    // Filtro por nombre
    if (searchTerm) {
      filtered = filtered.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por tipo
    if (selectedType) {
      filtered = filtered.filter(pokemon =>
        pokemon.types.includes(selectedType)
      );
    }

    // Filtro por peso
    if (minWeight) {
      filtered = filtered.filter(pokemon => pokemon.weight >= parseInt(minWeight));
    }
    if (maxWeight) {
      filtered = filtered.filter(pokemon => pokemon.weight <= parseInt(maxWeight));
    }

    // Filtro por altura
    if (minHeight) {
      filtered = filtered.filter(pokemon => pokemon.height >= parseInt(minHeight));
    }
    if (maxHeight) {
      filtered = filtered.filter(pokemon => pokemon.height <= parseInt(maxHeight));
    }

    // Ordenar alfabéticamente
    filtered.sort((a, b) => a.name.localeCompare(b.name));

    setFilteredPokemon(filtered);
  }, [searchTerm, allPokemon, minWeight, maxWeight, minHeight, maxHeight, selectedType]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status" />
        <p className="mt-3">Cargando Pokémon...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">Buscador de Pokémon</h1>
      
      {/* Formulario de búsqueda */}
      <Card className="mb-4">
        <Card.Body>
          <Form>
            <Row>
              <Col md={12} className="mb-3">
                <Form.Group>
                  <Form.Label>Buscar por nombre</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Escribe el nombre del Pokémon..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={4} className="mb-3">
                <Form.Group>
                  <Form.Label>Tipo</Form.Label>
                  <Form.Select 
                    value={selectedType} 
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    <option value="">Todos los tipos</option>
                    {types.map(type => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4} className="mb-3">
                <Form.Group>
                  <Form.Label>Peso (hectogramos)</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type="number"
                      placeholder="Min"
                      value={minWeight}
                      onChange={(e) => setMinWeight(e.target.value)}
                    />
                    <InputGroup.Text>-</InputGroup.Text>
                    <Form.Control
                      type="number"
                      placeholder="Max"
                      value={maxWeight}
                      onChange={(e) => setMaxWeight(e.target.value)}
                    />
                  </InputGroup>
                </Form.Group>
              </Col>

              <Col md={4} className="mb-3">
                <Form.Group>
                  <Form.Label>Altura (decímetros)</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type="number"
                      placeholder="Min"
                      value={minHeight}
                      onChange={(e) => setMinHeight(e.target.value)}
                    />
                    <InputGroup.Text>-</InputGroup.Text>
                    <Form.Control
                      type="number"
                      placeholder="Max"
                      value={maxHeight}
                      onChange={(e) => setMaxHeight(e.target.value)}
                    />
                  </InputGroup>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Resultados */}
      <p className="text-muted mb-3">
        Mostrando {filteredPokemon.length} de {allPokemon.length} Pokémon
      </p>

      <Row>
        {filteredPokemon.map(pokemon => (
          <Col md={3} sm={6} key={pokemon.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={pokemon.sprite} 
                alt={pokemon.name}
                className="p-3"
                style={{ backgroundColor: '#f8f9fa' }}
              />
              <Card.Body>
                <Card.Title className="text-capitalize">
                  #{pokemon.id} {pokemon.name}
                </Card.Title>
                <div className="mb-2">
                  {pokemon.types.map(type => (
                    <Badge 
                      key={type} 
                      bg="primary" 
                      className="me-1 text-capitalize"
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
                <Card.Text>
                  <small>
                    <strong>Peso:</strong> {pokemon.weight} hg<br />
                    <strong>Altura:</strong> {pokemon.height} dm
                  </small>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredPokemon.length === 0 && (
        <div className="text-center mt-5">
          <h4>No se encontraron Pokémon con esos criterios</h4>
        </div>
      )}
    </Container>
  );
}

export default PokemonSearch;
