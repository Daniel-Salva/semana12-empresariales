// src/DataLoader.jsx
import { useState } from 'react';
import axios from 'axios';
import { Button, ListGroup, Spinner, Alert } from 'react-bootstrap';

function DataLoader() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = () => {
    setLoading(true);
    setError(null);
    
    axios.get('https://swapi.dev/api/planets/')
      .then(response => {
        setData(response.data.results);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  };

  return (
    <div className="mt-4">
      <Button variant="primary" onClick={loadData} disabled={loading}>
        {loading ? 'Cargando...' : 'Cargar Planetas'}
      </Button>
      
      {loading && <Spinner animation="border" className="mt-3" />}
      {error && <Alert variant="danger" className="mt-3">Error: {error}</Alert>}
      
      {data.length > 0 && (
        <ListGroup className="mt-3">
          {data.map((planet, index) => (
            <ListGroup.Item key={index}>
              <strong>{planet.name}</strong> - Clima: {planet.climate}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
}

export default DataLoader;
