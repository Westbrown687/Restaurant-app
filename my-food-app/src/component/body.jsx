import "./body.css";

export function Body() {
  return (
    <>
      <div className="body-section">
        <div className="welcome-container">Welcome to our Foodbuzz</div>
        <div className="food-container">Its The Food You The Love</div>

        <div className="body-section-bottom">
          <button className="order-button">Order Now</button>

          <button className="booking-button">Book A Table</button>
        </div>
      </div>

      <div className="about-section">
        <div className="about-container-left">
          <div className="about-sec-A">
            <div className="about-wlc">Welcome Food Buzz</div>
            <div className="about-history">About Restaurant History !</div>
          </div>
          <div className="about-sec-B">
            <p>
              Synergistca conceptualize leveraged inte ectual capital through
              virtual and the a and Proactiviely initiate lrisk highyield a
              platforms after realtme froms growth that awesome tently matrix
              robusti method powerm foistcky Sytical concepta leved ntelectua
              anding capita hrough virtua nteectua that capta the and
              Proactiviely initiate low risk highyield platforms after realtme
              froms that there andin Proctive initate low risk high yeld
              platform aftering Conven iterate optimal paradigms reliable techno
            </p>
          </div>

          <button className="direction-container">Get a Direction</button>
        </div>

        <div className="about-container-right">
          <img className="cooking-pan" src="./cooking.png" alt="" />
        </div>
      </div>

      <div className="restaurant-special">
        <div>
          <img className="header-img" src="sc-img.png" alt="" />
        </div>
        <div className="special-text">Special Today</div>
        <div className="special-res">Restaurant With Special Foods</div>

        <div className="menu-container">
          <div className="fish-con">
            <img className="fish-img" src="fish.jpg" alt="" />
            <div className="mexican-text"> Mexican Food</div>
            <div className="cream-text">Cream Chicken Chiladas</div>
            <img className="rating-img" src="rating.png" alt="" />
          </div>
          <div className="chicken-con">
            <img className="chicken-img" src="full-chicken.jpg" alt="" />
            <div className="mexican-text"> Mexican Food</div>
            <div className="cream-text">Cream Chicken Chiladas</div>
            <img className="rating-img" src="rating.png" alt="" />
          </div>
          <div className="soup-con">
            <img className="soup-img" src="soup.jpg" alt="" />{" "}
            <div className="mexican-text"> Mexican Food</div>
            <div className="cream-text">Cream Chicken Chiladas</div>
            <img className="rating-img" src="rating.png" alt="" />
          </div>
          <div className="salad-con">
            <img className="salad-img" src="shrimp-salad.jpg" alt="" />
            <div className="mexican-text"> Mexican Food</div>
            <div className="cream-text">Cream Chicken Chiladas</div>
            <img className="rating-img" src="rating.png" alt="" />
          </div>
        </div>
      </div>

      <div className="res-bckground-img">
        <div>
          <img className="res-cake-img" src="sc-img.png" alt="" />
        </div>
        <div className="res-booking">Book a Online Table</div>
        <div className="res-table">Reservation Choose Your Table</div>

        <div>
          <div>
            <img src="bg-table.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}
