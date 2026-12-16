import './Header.css';

function Header() {
    return (
        <div className="nav">
            <a className="nav-link" href="#">Главная</a>
            <a className="nav-link" href="#">Каталог</a>
            <a className="nav-link" href="#">О нас</a>
            <a className="nav-link" href="#">Отзывы</a>
        </div>
    );
}

export default Header;