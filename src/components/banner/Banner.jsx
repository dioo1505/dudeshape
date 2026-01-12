import { IoSearch } from 'react-icons/io5';
import banner_img from '../../assets/banner__right--img.png';

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner__left">
        <h1 className="banner__left--title">
          Get Your Best Cosmetic Products Here
        </h1>
        <p className="banner__left--subtitle">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy
        </p>
        <div className="banner__left--search">
          <input type="text" placeholder="search..." />
          <div className="banner__left--icon">
            <IoSearch />
          </div>
        </div>
        <button className="banner__left--btn">Shop Now</button>
      </div>
      <div className="banner_right">
        <img src={banner_img} alt="image" />
      </div>
    </div>
  );
}

export default Banner
