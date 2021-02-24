import React, { useState } from "react";
import styled, { css } from "styled-components";
import { Link, useHistory } from "react-router-dom";
import { theme } from "../../lib";
import {
  Section,
  Text,
  Heading,
  Button2,
  StyledDiv,
  Container,
  Icon,
} from "../../components";
import SSMain from "../../assets/SS-db.jpg";
import Block1 from "../../assets/Block1.png";
import Block3 from "../../assets/Block3.png";
import Mac from "../../assets/mac.png";
import Block5 from "../../assets/Block5.png";
import Monthly from "../../assets/Monthly";
import Block4 from "../../assets/Block4.png";
import HomeTrees from "../../assets/HomeTrees";
import Annually from "../../assets/Annually";
import TickIcon from "../../assets/TickIcon";
import Pin from "../../assets/Pin.png";
import Pricing from "./Pricing";
import Table from "../../assets/Table.png";
import Garden from "../../assets/Garden.png";
import LongArrowDownIcon from "../../assets/LongArrowDownIcon";
import DataSS from "../../assets/data-ss.jpg";

import Faq from "./Faq";
import Customers from "./Customers";

const ImageWrapper = styled.div`
  width: 100%;
  justify-content: center;
  padding: ${(props) => props.pad && props.pad};
  max-width: ${(props) => props.maxWid && props.maxWid};
  img {
    width: 100%;
  }
  ${window.innerWidth < 769 &&
  css`
    flex-basis: 100%;
  `}
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
`;

const BookADemo = styled.button`
  border: ${(props) =>
    props.inverted ? `3px solid ${theme.BLUE_1}` : "3px solid white"};
  height: 50px;
  border-radius: 4px;
  background: transparent;
  width: 200px;
  color: ${(props) => (props.inverted ? `${theme.BLUE_1}` : "white")};
  font-size: 18px;
  font-weight: 500;
  margin:0 30px;
  cursor: pointer;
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

const ListNumber = styled.span`
  width: 30px;
  height: 30px;
  border-radius: 100%;
  border: 1px solid ${theme.WHITE};
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${theme.WHITE};
  margin-right: 10px;
  font-size: 12px;
  font-weight: 600;
  opacity: 0.8;
`;

const Image = styled.img`
  border-radius: ${(props) => props.rounded && "100%"};
`;

const DollarSpan = styled.span`
  font-size: 18px;
  margin-bottom: 10px;
  color: white;
  position: absolute;
  left: -19px;
  top: 5px;
  opacity: 0.8;
`;

const PurchaseSection = styled.section`
  background-color: ${theme.GRAY_10};
`;

const PurchaseCard = styled.div`
  padding: 100px 145px;
  background-color: ${(props) => props.bgColor && props.bgColor};
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  ${window.innerWidth < 769 &&
  css`
    padding: 0 15px;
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

const ConnectCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: ${theme.BLUE_2};
  padding: 20px 25px;
  width: 260px;
  height: 220px;
  border-radius: 4px;
  margin-right: 25px;
  z-index: 2;

  path {
    fill: white;
  }

  ${window.innerWidth < 769 &&
  css`
    margin-bottom: 10px;
    margin-right: 0;
  `}
`;
const RateList = styled.ul`
  padding-left: 40px;

  ${window.innerWidth < 769 &&
  css`
    padding: 0;
  `}
`;

const ConnectWrapper = styled.section`
  padding: 0px;
  display: flex;
  justify-content: center;
  max-width: 1440px;
  margin: -75px auto 0;

  ${window.innerWidth < 769 &&
  css`
    display: flex;
    justify-content: center;
    flex-direction: column;
    margin: 0;
    align-items: center;
    padding: 15px 0;
  `}
`;

const HoopsTitle = styled(Heading)`
  ${window.innerWidth < 769 &&
  css`
    display: flex;
    justify-content: center;
    flex-direction: column;
    margin: 0;
    align-items: center;
    height: 200px;
  `}
`;

const ButtonRow = styled(StyledDiv)`
  ${window.innerWidth < 769 &&
  css`
    display: flex;
    flex-direction: column;
    align-items: center;
  `}
`;

const sectionThreeTitles = [
  "Deep Linking Proprietary Technology",
  "Simple to Use",
  "Rapid Turnaround",
  "Affordable",
];

const connectCardData = [
  {
    title: "Simple Automations. Everywhere.",
    description:
      "Automatic comp-running. Electronic Signatures. Rehab and MAO calculators.",
    icon: "desktop_mac",
  },
  {
    title: "Flexibility",
    description: "Track all of your insights and reports in one place.",
    icon: "loop",
  },
  {
    title: "Privacy and Security",
    description:
      "We back up our servers daily and do not allow unauthorized access into any system.",
    icon: "security",
  },
];

const stripe = window.Stripe(
  "pk_live_51IAFa9Lgs0u1pHcAvYfZ6bMjLfWMIyhrLCoBv1Comeivb9hKjW0Kz7nXCaXzyuATUdWXhmfbFoC7Afc7Eorbt89D00Tua3pBQS"
);
const HomePage = () => {
  const history = useHistory();
  function scrollToFeatures() {
    const location = document.getElementById("features");

    window.scrollTo({
      top: location.offsetTop - 100,
      behavior: "smooth",
    });
  }

  const [isAnnual, setIsAnnual] = useState(false);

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
        lineItems: [{ price: "price_1IJhxzLgs0u1pHcADVJ2dH1S", quantity: 1 }],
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

  return (
    <Container hasFade>
      <Section bgImg={Block1} pad="100px 0 200px">
        <StyledDiv maxWidth="1440px" pad="20px" flexDirection="column">
          <Heading level={2} size="3rem" col="white" marg="0 0 30px 0">
            SIMPLIFYREI
          </Heading>

          <Heading level={2} size="2rem" col="white" marg="0 0 30px 0">
            Less Stress. More Deals. Real Estate Simplified.
          </Heading>

          <StyledDiv maxWid="480px" noFlex>
            <Text size="1.3rem" col="white" marg="0 0 54px 0" lineHeight="34px">
              Automate your follow up process and close more deals. Spend more
              time doing the things you love and less time in front of a
              computer by utilizing our automated workflows.
            </Text>
          </StyledDiv>

          <ButtonRow>
            <Button2
              borderColor="transparent"
              text="Start Here"
              bg="white"
              onClick={() => history.push("/register")}
              textButton={theme.BLUE_1}
            />

            <BookADemo
              onClick={() =>
                (window.location = "http://calendly.com/simplifyrei")
              }
            >
              Book A Demo
            </BookADemo>
          </ButtonRow>

          <LongArrowDownIcon
            onClick={scrollToFeatures}
            width="28px"
            height="35px"
            style={{
              cursor: "pointer",
              position: "absolute",
              bottom: "100px",
              left: "calc(50% - 15px)",
              transform: "translateX(-50%)",
            }}
          />
        </StyledDiv>

        <StyledDiv justifyContent="center">
          <ImageWrapper>
            <Image width="auto" height="auto" src={SSMain} />
          </ImageWrapper>
        </StyledDiv>
      </Section>

      <ConnectWrapper>
        {connectCardData.map((item) => (
          <ConnectCard>
            <Icon type={item.icon} dimensions="50px" color="white" />
            <Heading
              letterSpacing="2px"
              level={4}
              ta="center"
              size="16px"
              col="white"
              marg="0 0 15px 0"
              textTransform="uppercase"
            >
              {item.title}
            </Heading>

            <Text col="white" size="14px" ta="center" lineHeight="20px">
              {item.description}
            </Text>
          </ConnectCard>
        ))}
      </ConnectWrapper>

      <Section id="features" pad="80px 20px">
        <StyledDiv alignSelf="center">
          <StyledDiv maxWid="570px" flexDirection="column">
            <StyledDiv flexDirection="column">
              <StyledDiv flexDirection="row" marg="0 0 20px">
                <Heading
                  level={4}
                  size="28px"
                  lineHeight="48px"
                  col={theme.BLACK_6}
                  marg="8px 0 0"
                  weight="600"
                >
                  Spend less time moving information and more time closing deals
                </Heading>
              </StyledDiv>

              <Text
                size="18px"
                lineHeight="28px"
                col={theme.GRAY_9}
                marg="0 0 30px 0"
              >
                With SimplifyREI, there is no need to be a technology expert to
                use our automation tools. Our CRM is designed with that in mind
                to win you back your lost time on manual actions – allowing you
                to focus on what is important: Following up and closing deals.
              </Text>
            </StyledDiv>

            <ButtonRow>
              <Button2
                bgColor={theme.BLUE_1}
                text="Start Here"
                borderColor="white"
                color="white"
                onClick={() => history.push("/register")}
              />
              <BookADemo
                inverted
                onClick={() =>
                  (window.location = "http://calendly.com/simplifyrei")
                }
              >
                Book A Demo
              </BookADemo>
            </ButtonRow>
          </StyledDiv>
        </StyledDiv>

        <StyledDiv justifyContent="center">
          <ImageWrapper style={{ border: "1px solid #ddd" }}>
            <video width="100%" height="100%" autoPlay loop muted>
              <source src="laptop.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </ImageWrapper>
        </StyledDiv>
      </Section>

      <PurchaseSection id="pricing">
        <StyledDiv
          bgSize="100% 100%"
          bgImg={require("../../assets/Pricing.png")}
        >
          <PurchaseCard>
            <Monthly width="60" height="60" style={{ marginBottom: "40px" }} />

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
              col={theme.BLUE_90}
              size="36px"
              ta="center"
              marg="0 0 13px 0"
              pos="relative"
            >
              {isAnnual ? '$2197/yr' : '$199/mo'}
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
                <span>Zillow Property Integration</span>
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
                <span>1 hour onboarding with our awesome team</span>
              </PurchaseItem>
            </StyledDiv>

            <ButtonRow>
              <BookBDemo onClick={() => setIsAnnual(false)} inverted={isAnnual}>
                Monthly
              </BookBDemo>

              <BookBDemo onClick={() => setIsAnnual(true)} inverted={!isAnnual}>
                Annual
              </BookBDemo>              
            </ButtonRow>

            {/* <ButtonRow>
              <Button2
                bgColor="white"
                text="Start Here"
                borderColor="white"
                onClick={() => history.push("/register")}
              />
              <BookADemo
                onClick={() =>
                  (window.location = "http://calendly.com/simplifyrei")
                }
              >
                Book A Demo
              </BookADemo>              
            </ButtonRow> */}

            <Text col="white" size="17px" weight="500" marg="40px 10px 20px">
              $497 Setup Fee Required
            </Text>
            <Text col="white" size="14px">
              Non-Refundable Setup Fee. SimplifyREI Concierge will integrate all
              of your lead sources and take you through an in-depth walkthrough
              of your system.
            </Text>
          </PurchaseCard>

          {/*
            <PurchaseCard bgColor={theme.BLACK_5}>
              <Annually
                width='60'
                height='60'
                style={{ marginBottom: '40px' }}
              />

              <Heading
                level={2}
                col='white'
                size='48px'
                marg='0 0 16px 0'
                ta='center'
              >
                Annually
              </Heading>

              <Text
                col='white'
                size='22px'
                lineHeight='34px'
                marg='0 0 12px 0'
                ta='center'
                opacity='0.8'
              >
                In vel et et pharetra elementum, amet, phasellus morbi
                eu. Senectus dui in.
              </Text>

              <Text
                col='white'
                size='36px'
                ta='center'
                marg='0 0 13px 0'
                pos='relative'
              >
                <DollarSpan>$</DollarSpan> 2500/year
              </Text>

              <StyledDiv marg='0 0 50px 0' flexDirection='column'>
                <PurchaseItem>
                  <TickIcon />
                  <span>Habitasse in id.</span>
                </PurchaseItem>

                <PurchaseItem>
                  <TickIcon />
                  <span>Facilisis odio.</span>
                </PurchaseItem>

                <PurchaseItem>
                  <TickIcon />
                  <span>Sit aliquet rutrum purus.</span>
                </PurchaseItem>
              </StyledDiv>

              <Button2
                borderColor='white'
                color='white'
                bgColor='transparent'
                text='Purchase'
                showArrow
              />
            </PurchaseCard>
          */}
        </StyledDiv>
      </PurchaseSection>

      <Section id="faq" bgColor={theme.GRAY_10} justifyContent="center">
        <StyledDiv
          justifyContent="center"
          flexDirection="column"
          alignItems="center"
        >
          <Heading
            level={3}
            size="3rem"
            col={theme.BLACK_5}
            wid="100%"
            ta="center"
            marg="0 0 50px 0"
          >
            Frequently Asked Questions
          </Heading>

          <Faq />
        </StyledDiv>
      </Section>

      <Section bgImg={Block3} pad="80px 20px">
        <HoopsTitle level={3} size="2rem" col="white" ta="center" wid="100%">
          SIMPLE FOLLOW-UP FOR REAL ESTATE INVESTORS
          <BookBDemo onClick={() => (window.location = "https://calendly.com/simplifyrei/30-minute-demo")}>BOOK A DEMO</BookBDemo>
        </HoopsTitle>
        
      </Section>
    </Container>
  );
};

export default HomePage;
