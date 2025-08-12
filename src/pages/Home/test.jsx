import React from 'react';
import classes from './testwork.module.css';
import cadet from './assets/logo.png';
import searchIcon from './assets/search-normal.png';
import heartIcon from './assets/heart.png';
import bagIcon from './assets/bag.png';
import profileIcon from './assets/profile.png';
import imageOne from './assets/model1.png';

const Testwork = () => {
  return (
    <>
    <div className={classes.diva}>
      <div className={classes.logo}>
        <img src={cadet} alt="Company Logo" className={classes.logodiv} />
      </div>

      <div className={classes.headerp}>
        <div className={classes.searchdiv}>
          <img src={searchIcon} className={classes.search} alt="Search" />
          <input placeholder="Search" className={classes.searchp} />
        </div>

        <div className={classes.class} >
          <select>
            <option className={classes.classdiv}>SINCE 1973</option>
          </select>
          <select>
            <option className={classes.classdiv}>SERVICES</option>
          </select>
          <select>
            <option className={classes.classdiv}>EXPERIENCE</option>
          </select>
          <select>
            <option className={classes.classdiv}>SHOP</option>
          </select>
          <select>
            <option className={classes.classdiv}>PROJECT X</option>
          </select>
        </div>

        <div className={classes.favouritediv}>
          <img src={heartIcon} className={classes.heart} alt="Heart" />
          <img src={bagIcon} className={classes.bag} alt="Bag" />
          <div className={classes.mykbdiv}>
            <img src={profileIcon} className={classes.profilecircle} alt="Profile" />
            <p>My KB</p>
          </div>
        </div>
      </div>

      <div className={classes.bodyandimage}>
        <div className={classes.bodyyy}>
          <p className={classes.founders}>FOUNDER'S STYLE SINCE</p>
          <p className={classes.foundersp}>1973</p>
          <p className={classes.wordrobe}>
            A lascivious wordrobe statement <br /> that can never lose its power
          </p>
          <button className={classes.book}>Book an appointment</button>
        </div>
        
        <div className={classes.imagen}>
          <img src={imageOne} alt="Wardrobe" />
        </div>
      </div>
    </div>

    </>
  );
};

export default Testwork;
