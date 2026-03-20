import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Detail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const nameRef = useRef(null);
    const securityLevelRef = useRef(null);
    const mediaTypeRef = useRef(null);

    // Выносим функцию загрузки из useEffect
    const loadItem = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://localhost:5000/items/${id}`);
            setItem(response.data);
            setError(null);
        } catch (error) {
            console.error("Ошибка загрузки:", error);
            setError("Не удалось загрузить информацию о медиаресурсе");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItem();
    }, [id]); // Теперь зависимость только id

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!nameRef.current.value) {
            setError("Название обязательно для заполнения");
            return;
        }

        const updatedItem = {
            name: nameRef.current.value,
            securityLevel: securityLevelRef.current.value,
            mediaType: mediaTypeRef.current.value
        };

        try {
            await axios.put(`http://localhost:5000/items/${id}`, updatedItem, {
                headers: { "Content-Type": "application/json" }
            });
            navigate('/');
        } catch (error) {
            console.error("Ошибка обновления:", error);
            setError("Не удалось обновить медиаресурс. Проверьте подключение к серверу.");
        }
    };

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;
    if (!item) return <div>Медиаресурс не найден</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h1>Редактирование медиаресурса</h1>
            <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>
                        Название:
                        <input 
                            type="text" 
                            ref={nameRef} 
                            defaultValue={item.name}
                            required 
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </label>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>
                        Уровень безопасности:
                        <select 
                            ref={securityLevelRef} 
                            defaultValue={item.securityLevel || 'low'}
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        >
                            <option value="low">Низкий</option>
                            <option value="medium">Средний</option>
                            <option value="high">Высокий</option>
                        </select>
                    </label>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>
                        Тип медиа:
                        <select 
                            ref={mediaTypeRef} 
                            defaultValue={item.mediaType || 'news'}
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        >
                            <option value="news">Новостной портал</option>
                            <option value="social">Социальная сеть</option>
                            <option value="tv">Телеканал</option>
                        </select>
                    </label>
                </div>
                <button 
                    type="submit" 
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Сохранить
                </button>
                <button 
                    type="button" 
                    onClick={() => navigate('/')}
                    style={{
                        padding: '10px 20px',
                        marginLeft: '10px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Отмена
                </button>
            </form>
        </div>
    );
};

export default Detail;