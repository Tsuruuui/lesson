import './Content.css';

function Content() {
    return (
        <div className="container">
            <h2 className="title">Список покупок:</h2>
            <ul className="list">
                <li>Молоко</li>
                <li>Кефир</li>
                <li>Сметана</li>
                <li>Хлеб</li>
                <li>Помидоры</li>
                <li>Огурцы</li>
                <li>Чай</li>
            </ul>
        </div>
    );
}

export default Content;