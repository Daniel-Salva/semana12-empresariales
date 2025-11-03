// src/CharacterLoader.jsx
import { useState } from 'react';
import axios from 'axios';
import { Button, Card, Container, Row, Col, Spinner, Alert } from 'react-bootstrap';

function CharacterLoader() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadCharacters = () => {
    setLoading(true);
    setError(null);
    
    axios.get('https://swapi.dev/api/people/')
      .then(response => {
        setCharacters(response.data.results);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  };

  return (
    <Container>
      <Button 
        variant="success" 
        onClick={loadCharacters} 
        disabled={loading}
        className="mb-4"
      >
        {loading ? 'Cargando...' : 'Cargar Personajes'}
      </Button>
      
      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">Error: {error}</Alert>}
      
      <Row>
        {characters.map((character, index) => (
          <Col md={4} key={index} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{character.name}</Card.Title>
                <Card.Text>
                  <strong>Altura:</strong> {character.height} cm<br />
                  <strong>Peso:</strong> {character.mass} kg<br />
                  <strong>Género:</strong> {character.gender}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CharacterLoader;