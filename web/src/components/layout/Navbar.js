import React from "react";
import styled, { css } from "styled-components";
import { useSelector, useDispatch } from "react-redux";

import Button2 from "../common/Button2";
import Logo from "../../assets/Logo";
import { theme } from "../../lib";
import { Text, StyledDiv } from "../";

import { NavLink, useHistory } from "react-router-dom";

const Container = styled.div`
  width: 100%;
  height: 100px;
  background: white;
  box-shadow: 0 0 3px #aaa;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
`;

const BookADemo = styled.button`
  border: ${(props) =>
    props.inverted ? `3px solid ${theme.BLUE_1}` : "3px solid white"};
  border-radius: 4px;
  background: transparent;
  width: 200px;
  color: ${(props) => (props.inverted ? `${theme.BLUE_1}` : "white")};
  font-size: 18px;
  font-weight: 500;
  margin-left: 30px;
  cursor: pointer;
`;

const NavbarWrapper = styled.div`
  max-width: 1440px;
  padding: 0 15px;
  height: 100%;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${window.innerWidth < 769 &&
  css`
    justify-content: center;
  `}
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
`;

const NavListWrapper = styled.div`
  display: flex;
  align-items: center;
`;

const NavItem = styled.li`
  font-size: 20px;
  margin-right: 55px;
  cursor: pointer;

  a {
    color: ${theme.BLACK_5};
  }
`;

const StyledImage = styled.img`
  width: 145px;
  height: 31px;
`;

const NavButtonRow = styled(StyledDiv)`
  button {
    display: block;
  }
  ${window.innerWidth < 769 &&
    css`
      display: none;
    `}
`;

const MobileNavbar = () => (
  <div>
    <NavList>
      <NavItem>Features</NavItem>
      <NavItem>Pricing</NavItem>
      <NavItem>FAQs</NavItem>
    </NavList>
  </div>
);

const Navbar = () => {
  const stripe = window.Stripe(
    "pk_live_51IAFa9Lgs0u1pHcAvYfZ6bMjLfWMIyhrLCoBv1Comeivb9hKjW0Kz7nXCaXzyuATUdWXhmfbFoC7Afc7Eorbt89D00Tua3pBQS"
  );
  const { user } = useSelector((state) => state),
    dispatch = useDispatch(),
    history = useHistory(),
    isMobile = window.innerWidth < 768;

  function logout() {
    dispatch({
      type: "LOGOUT",
      payload: null,
    });

    history.push("/");
  }

  async function sub() {
    stripe
      .redirectToCheckout({
        lineItems: [{ price: "price_1IFlytLgs0u1pHcA9J6udBGl", quantity: 1 }],
        mode: "subscription",
        /*
         * Do not rely on the redirect to the successUrl for fulfilling
         * purchases, customers may not always reach the success_url after
         * a successful payment.
         * Instead use one of the strategies described in
         * https://stripe.com/docs/payments/checkout/fulfill-orders
         */
        successUrl: "https://simplifyrei.net/success",
        cancelUrl: "https://simplifyrei.net/cancel",
      })
      .then((a) => console.log(a))
      .catch((e) => console.log(e));
  }

  async function oneTime() {
    stripe
      .redirectToCheckout({
        lineItems: [{ price: "price_1IFlytLgs0u1pHcAslqAgOu0", quantity: 1 }],
        mode: "payment",
        /*
         * Do not rely on the redirect to the successUrl for fulfilling
         * purchases, customers may not always reach the success_url after
         * a successful payment.
         * Instead use one of the strategies described in
         * https://stripe.com/docs/payments/checkout/fulfill-orders
         */
        successUrl: "https://simplifyrei.net/success",
        cancelUrl: "https://simplifyrei.net/cancel",
      })
      .then((a) => console.log(a))
      .catch((e) => console.log(e));
  }

  function handleScroll(sectionId) {
    let location = document.getElementById(sectionId);

    if (!location) {
      history.push("/");
      setTimeout(() => {
        location = document.getElementById(sectionId);
        window.scrollTo({
          top: location.offsetTop - 100,
          behavior: "smooth",
        });
      }, 200);

      return;
    }

    window.scrollTo({
      top: location.offsetTop - 100,
      behavior: "smooth",
    });
  }

  return (
    <Container>
      <NavbarWrapper style={{ padding: isMobile && "0 15px" }}>
        {/* <StyledImage src={Logo} alt='Logo' /> */}

        <img
          src={require("../../assets/logo.png")}
          style={{ cursor: "pointer" }}
          width="210px"
          onClick={() => history.push("/")}
        />

        <NavListWrapper>
          <NavList>
            {user ? (
              <React.Fragment>
                <NavItem onClick = {() => (window.location = "https://podio.com/webforms/25858936/1933334")}>Support</NavItem>
                <NavItem onClick = {() => (window.location = "https://podio.com/webforms/25859553/1933411")}>Submit Feedback</NavItem>
                <NavItem onClick = {() => (window.location = "https://simplifyrei.firstpromoter.com/")}>Affiliate</NavItem>
                <Text
                  marg="0 55px 0 0"
                  weight="600"
                  size="13px"
                  col={theme.BLUE_1}
                >
                  {user.email}
                </Text>
                <Button2 text="Logout" onClick={logout} />
              </React.Fragment>
            ) : (
              !isMobile && (
                <React.Fragment>
                  <NavItem onClick={() => handleScroll("features")}>
                    Features
                  </NavItem>
                  <NavItem onClick={() => handleScroll("pricing")}>
                    Pricing
                  </NavItem>
                  <NavItem onClick={() => handleScroll("faq")}>FAQ</NavItem>
                </React.Fragment>
              )
            )}
          </NavList>
          {!user && (
            <NavButtonRow>
              <Button2
                bgColor={theme.BLUE_1}
                text="Start Here"
                borderColor="white"
                color="white"
                onClick={() => history.push("/register")}
              />
              <BookADemo
                inverted
                onClick={() => history.push("/bookDemo")}
              >
                Book A Demo
              </BookADemo>
            </NavButtonRow>
          )}
        </NavListWrapper>
      </NavbarWrapper>
    </Container>
  );
};

export default Navbar;
