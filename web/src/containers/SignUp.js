import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import styled, { css } from "styled-components";
import { 
  Container, 
  Text,
  Button2, 
  SignupPaymentForm, 
  Section,
  StyledDiv,
  Heading
} from "../components";
import { theme } from "../lib";

import TickIcon from "../assets/TickIcon";
import Monthly from "../assets/Monthly";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import AddCardBG from "../assets/card-bg.png";
import DisplayImg from "../assets/displayScreen.png";

const stripe = loadStripe(process.REMOVED.REACT_APP_REMOVED_PK);

const PurchaseSection = styled.section`
  background-color: ${theme.GRAY_10};
`;

const ButtonRow = styled(StyledDiv)`
  ${window.innerWidth < 769 &&
  css`
    display: flex;
    flex-direction: column;
    align-items: center;
  `}
`;
const StyledDisplayImg = styled.img`
    position: absolute;
    bottom: -20px;
    right: 0px;
    ${window.innerWidth < 769 &&
      css`
        position: relative;
      `}
`;
const BookBDemo = styled.button`
  border: ${(props) =>
    props.inverted ? "3px solid white" : `3px solid ${theme.BLUE_90}`};
  height: 50px;
  border-radius: 4px;
  background: ${(props) => (props.inverted ? "white" : `${theme.BLUE_90}`)};
  width: 200px;
  color: ${(props) => (props.inverted ? `${theme.BLUE_90}` : "white")};
  font-size: 18px;
  font-weight: 500;
  margin:0 30px;
  cursor: pointer;
  &:focus {
    outline: 0;
  }
`;


const PurchaseCard = styled.div`
  padding: 50px 145px;
  background-color: ${(props) => props.bgColor && props.bgColor};
  max-width: 60%;
  display: flex;
  flex: 1;
  flex-direction: column;  
  align-items: center;

  ${window.innerWidth < 769 &&
  css`
    padding: 0 15px;
    max-width: 100%;
  `}
`;

const PurchaseItem = styled.div`
  color: ${theme.WHITE};
  font-size: 16px;
  opacity: 0.8;
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  opacity: ${(props) => props.disabled && "0.5"};

  svg {
    margin-right: 10px;
  }
`;

const Signup = ({ logout }) => {
  const [method, setMethod] = useState('monthly');
  const [isAnnual, setIsAnnual] = useState(false);
  function scrollToCard() {
    const location = document.getElementById("card-section");

    window.scrollTo({
      top: location.offsetTop - 100,
      behavior: "smooth",
    });
  }
  
  const selectMethod = (str_method) => {
    setMethod(str_method)
    scrollToCard();
  }



  return (
    <Container wid="100%">
      <PurchaseSection id="pricing">
        <StyledDiv
          bgSize="100% 100%"
          bgImg={require("../assets/Pricing.png")}
          bgColor={'#aaa'}
          position="relative"
        >
          <PurchaseCard>
            <Heading
              level={2}
              col="white"
              size="48px"
              marg="0 0 16px 0"
              ta="center"
            >
              {isAnnual ? 'Annually' : 'Monthly'}
            </Heading>

            <Text
              col={theme.BLUE_1}
              size="36px"
              ta="center"
              marg="0 0 13px 0"
              pos="relative"
            >
              {isAnnual ? '$2197/yr' : '$199/mo'}
            </Text>
            <Text
              col={theme.WHITE}
              size="16px"
              marg="0 0 13px 0"
              pos="relative">We defer your first monthly payment of $199 for 10 days :)
            </Text>

            <StyledDiv marg="0 0 50px 0" flexDirection="column">
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Unlimited Users</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>MAO and Rehab Calculator</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Automatic Electronic Signatures ( JVS, Addendums, Purchase, etc)</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Campaign KPI Tracking</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Customizable Drip Campaigns</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Automated Team Tasks</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Centralize all communication in one place</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>Automations designed to maximize your business</span>
              </PurchaseItem>
              <PurchaseItem style={{ alignSelf: "center" }}>
                <TickIcon />
                <span>1 hour onboarding and training</span>
              </PurchaseItem>
            </StyledDiv>

            <ButtonRow>
              <BookBDemo onClick={() => selectMethod('monthly')} inverted={method === 'monthly'}>
                Monthly
              </BookBDemo>

              <BookBDemo onClick={() => selectMethod('annual')} inverted={method === 'annual'}>
                Annual
              </BookBDemo>              
            </ButtonRow>          

            <Text col="white" size="17px" weight="500" marg="40px 10px 20px">
              $497 Setup Fee Required
            </Text>
            <Text col="white" size="14px" ta='center'>
              Non-Refundable Setup Fee. SimplifyREI Concierge will integrate all
              of your lead sources and take you through an in-depth walkthrough
              of your system.
            </Text>
          </PurchaseCard>          
          <StyledDisplayImg src={DisplayImg} />
        </StyledDiv>
      </PurchaseSection>
      <Section id="card-section" bgImg={AddCardBG} pad="100px 0 200px">
        <Container
          pad="20px"
          marg="0 0 0 20%"
          hasFlex
          flexDir="column"
          contentJustify="center"
          itemsAlign="center"
          ht="100vh"
          maxWid="400px"
        >
          <Container wid="100%">
            <Text size="25px" weight="600">
              ADD A CARD
            </Text>
            <Text marg="5px 0 10px" size="14px">
              You must add a card in order to register to SimplifyREI.
              <br />
              <br />
            </Text>

            <Text marg="5px 0 10px" size="13px" col={theme.GRAY_2}>
              You will be billed a one time non-refundable setup fee of $497 and
              {method === 'annual' ? ' $2197 annual' : ' $199 monthly'} fee starting 10 days after signup.
            </Text>

            <Elements stripe={stripe}>
              <SignupPaymentForm idx={0} update={true} method={method}/>
            </Elements>
          </Container>

          <Container pad="5px" pointer onClick={logout}>
            <Text size="12px" fontStyle="italic">
              Switch account
            </Text>
          </Container>
        </Container>
      </Section>
    </Container>
  );
}

const mapStateToProps = (state) => {
  const { user } = state;

  return { user };
};

const mapDispatchToProps = (dispatch) => {
  return {
    logout: (payload, navigation) => {
      dispatch({
        type: "LOGOUT",
      });
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Signup);
