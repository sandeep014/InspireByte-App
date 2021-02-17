import React, { useState } from "react";
import { connect } from "react-redux";
import { Container, Text, SignupPaymentForm, Section } from "../components";
import { theme } from "../lib";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Block1 from "../assets/Block1.png";
import AddCardBG from "../assets/card-bg.png";

const stripe = loadStripe(process.REMOVED.REACT_APP_REMOVED_PK);

function Signup({ logout }) {
  return (
    <Container wid="100%">
      <Section bgImg={AddCardBG} pad="100px 0 200px">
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
              /* You will be billed a one time setup fee of $497 and $199
              monthly fee directly.*/ You will be billed a one-time
              nonrefundable setup fee of $497 and $199 monthly fee starting 10
              days after signup.
            </Text>

            <Elements stripe={stripe}>
              <SignupPaymentForm idx={0} update={true} />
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
