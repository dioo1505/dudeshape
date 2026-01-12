import { FaRegUser, FaTree } from 'react-icons/fa';
import { FaBarsStaggered } from 'react-icons/fa6';
import { RiShoppingCartFill } from 'react-icons/ri';
import './Header.css';

const Header = () => {
  return (
    <div class="header">
      <a href="/">
        <span>Dudeshape</span>
      </a>
      <nav class="header__links">
        <ul>
          <li>
            <a class="header__links-link" href="#">
              Home
            </a>
          </li>
          <li>
            <a class="header__links-link" href="#">
              Products
            </a>
            <li>
              <a class="header__links-link" href="#">
                About Us
              </a>
            </li>
            <li>
              <a class="header__links-link" href="#">
                Contact Us
              </a>
            </li>
          </li>
        </ul>
      </nav>
      <div className="header__icons">
        <FaRegUser />
        <RiShoppingCartFill />
        <FaBarsStaggered />
        <FaTree />
      </div>
    </div>
  );
};

export default Header;
