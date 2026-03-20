import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadData = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:5000/items");
            setItems(response.data);
            setError(null);
        } catch (error) {
            console.error("Ошибка запроса:", error);
            setError("Не удалось загрузить данные. Убедитесь, что сервер запущен (json-server)");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteItem = async (id) => {
        if (window.confirm('Вы уверены, что хотите удалить этот медиаресурс?')) {
            try {
                await axios.delete(`http://localhost:5000/items/${id}`);
                setItems(items.filter(item => item.id !== id));
            } catch (error) {
                console.error("Ошибка удаления:", error);
                setError("Не удалось удалить элемент");
            }
        }
    };

    if (loading) return <div style={{ padding: '20px' }}>Загрузка...</div>;
    if (error) return (
        <div style={{ padding: '20px' }}>
            <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>
            <button onClick={loadData}>Повторить попытку</button>
        </div>
    );

    return (
    <div style={{ padding: '20px' }}>
        <h1>Мониторинг безопасности медиаресурсов</h1>
        {items.length === 0 ? (
            <p>Нет добавленных медиаресурсов</p>
        ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {items.map(item => (
                    <li key={item.id} style={{ 
                        marginBottom: '10px',
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        display: 'flex',
                        flexDirection: 'column', // Изменили на колонку
                        gap: '5px'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Link to={`/detail/${item.id}`} style={{ 
                                textDecoration: 'none', 
                                color: '#333',
                                fontWeight: 'bold'
                            }}>
                                {item.name}
                            </Link>
                            <button 
                                onClick={() => deleteItem(item.id)} 
                                style={{
                                    padding: '5px 10px',
                                    backgroundColor: '#ff4444',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '3px',
                                    cursor: 'pointer'
                                }}
                            >
                                Удалить
                            </button>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '10px', fontSize: '0.9em' }}>
                            <span style={{
                                padding: '2px 8px',
                                borderRadius: '3px',
                                backgroundColor: 
                                    item.securityLevel === 'high' ? '#ff4444' :
                                    item.securityLevel === 'medium' ? '#ffbb33' : '#00C851',
                                color: 'white'
                            }}>
                                {item.securityLevel === 'high' ? 'Высокий риск' :
                                 item.securityLevel === 'medium' ? 'Средний риск' : 'Низкий риск'}
                            </span>
                            
                            <span style={{
                                padding: '2px 8px',
                                borderRadius: '3px',
                                backgroundColor: '#e0e0e0',
                                color: '#333'
                            }}>
                                {item.mediaType === 'news' ? 'Новостной портал' :
                                 item.mediaType === 'social' ? 'Социальная сеть' : 'Телеканал'}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        )}
        <Link to="/add" style={{
            display: 'inline-block',
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px'
        }}>
            Добавить медиаресурс
        </Link>
    </div>
);
};

export default Home;