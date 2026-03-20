import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Form = () => {
    const nameRef = useRef(null);
    const securityLevelRef = useRef(null);
    const mediaTypeRef = useRef(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newItemData = {
            name: nameRef.current.value,
            securityLevel: securityLevelRef.current.value,
            mediaType: mediaTypeRef.current.value
        };

        try {
            await axios.post("http://localhost:5000/items", newItemData, {
                headers: { "Content-Type": "application/json" }
            });
            navigate('/');
        } catch (error) {
            console.error("Ошибка создания:", error);
            setError("Не удалось добавить медиаресурс");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Добавление медиаресурса</h1>

            {error && (
                <div style={{ color: 'red', padding: '10px 0' }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>
                        Название:
                        <input
                            type="text"
                            ref={nameRef}
                            required
                            style={{
                                width: '100%',
                                padding: '8px',
                                marginTop: '5px'
                            }}
                        />
                    </label>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>
                        Уровень безопасности:
                        <select
                            ref={securityLevelRef}
                            defaultValue="low"
                            style={{
                                width: '100%',
                                padding: '8px',
                                marginTop: '5px'
                            }}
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
                            defaultValue="news"
                            style={{
                                width: '100%',
                                padding: '8px',
                                marginTop: '5px'
                            }}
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
                    Добавить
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

export default Form;
