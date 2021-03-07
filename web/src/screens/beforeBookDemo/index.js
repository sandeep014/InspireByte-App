import React, { useState } from "react";
import PhoneInput from "react-phone-number-input";
import { Link } from "react-router-dom";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import "./beforeDemo.css";
import "react-phone-number-input/style.css";

const quesitonTypes = {
  TEXT_INPUT: 0,
  CHOICE: 1,
};

const SurveyQuestionPhoneInput = ({ onSubmit }) => {
  const [error, setError] = useState("");
  const [inp, setInp] = useState("");

  const handleMouseDown = (e) => {
    if (e.key === "Enter" && inp !== "") {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    onSubmit(inp);
  };

  return (
    <TextInputScaffold onSubmit={handleSubmit} error={error}>
      <PhoneInput
        country="US"
        value={inp}
        onChange={setInp}
        onKeyDown={handleMouseDown}
      />
    </TextInputScaffold>
  );
};

const SurveyQuestionEmailInput = ({ onSubmit }) => {
  const [error, setError] = useState("");
  const [value, setValue] = useState("");

  const handleSubmit = (value) => {
    const mailReg = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    const isValidEmail = mailReg.test(value)
    if (isValidEmail) {
      setError("");
      onSubmit(value);
    } else {
      setError("Invalid email");
    }
  };
  return (
    <TextInputScaffold onSubmit={handleSubmit} error={error}>
      <CommonTextInputField
        type="email"
        value={value}
        setValue={setValue}
        onSubmit={handleSubmit}
        onBl
      />
    </TextInputScaffold>
  );
};

const SurveyQuestionTextInput = ({ onSubmit }) => {
  const [value, setValue] = useState("");
  const handleSubmit = () => {
    onSubmit(value);
  };

  return (
    <TextInputScaffold onSubmit={handleSubmit}>
      <CommonTextInputField
        type="text"
        onSubmit={handleSubmit}
        value={value}
        setValue={setValue}
      />
    </TextInputScaffold>
  );
};

// scafolding component for text inputs
const TextInputScaffold = ({ error, onSubmit, children }) => {
  return (
    <div className="input-text-wrapper">
      {children}

      {error ? (
        <div className="validation-error">{error}</div>
      ) : (
        <div className="submit-zone">
          <button
            className="btn input-text-btn"
            onClick={() => {
              onSubmit();
            }}
          >
            <span className="title">OK</span>
            <span>
              <svg height="13" width="16">
                <path d="M14.293.293l1.414 1.414L5 12.414.293 7.707l1.414-1.414L5 9.586z"></path>
              </svg>
            </span>
          </button>

          <div class="">
            press <strong>Enter ↵</strong>
          </div>
        </div>
      )}
    </div>
  );
};

const CommonTextInputField = ({ value, setValue, type, onSubmit }) => {
  // const [inp, setInp] = useState("");

  const handleMouseDown = (e) => {
    if (e.key === "Enter" && value !== "") {
      onSubmit(value);
    }
  };

  return (
    <input
      onChange={(e) => {
        setValue(e.target.value);
      }}
      type={type}
      value={value}
      className="survey-question-text-input"
      onKeyDown={handleMouseDown}
    />
  );
};

const SurveyQuestionChoiceInput = ({ answer, onSubmit, choices }) => {
  return (
    <div className="survey-choices">
      {choices.map((choice, index) => (
        <div
          className={`survey-choice ${
            answer === choice.value ? "selected" : ""
          }`}
          key={`sc_${index}`}
          onClick={() => {
            onSubmit(choice.value);
          }}
        >
          <span className="choice-lable">
            {choice.label ? choice.label : (10 + index).toString(36)}
          </span>
          <span className="choice-text">{choice.text}</span>
        </div>
      ))}
    </div>
  );
};

const SurveyQuestionItem = ({ index, question, answer, onSubmit }) => {
  return (
    <div className="survey-question-item">
      <div className="survey-question-wrapper">
        <span className="question-number">{index}</span>
        <div className="number-question-spacer">
          <span aria-hidden="true" class="icon__Boundary-sc-2r3yc0-0 cxvmsk">
            <svg height="10" width="11">
              <path d="M7.586 5L4.293 1.707 5.707.293 10.414 5 5.707 9.707 4.293 8.293z"></path>
              <path d="M8 4v2H0V4z"></path>
            </svg>
          </span>
        </div>

        <div className="the-question">
          {question.title} <span>*</span>
        </div>
      </div>

      <div className="survey-question-input-wrapper">
        {
          <question.inputTaker
            onSubmit={onSubmit}
            {...question.props}
            answer={answer}
          />
        }
        {/* <SurveyQuestionTextInput onSubmit={onSubmit} /> */}
        {/* <SurveyQuestionChoiceInput
          choices={[
            { value: "yehone", text: "Choice one" },
            { value: "yalhone", text: "Choice two" },
            { value: "effect", text: "Choice three" },
          ]}
        /> */}
      </div>
    </div>
  );
};

const questions = [
  {
    title: "What is your first name?",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionTextInput,
  },
  {
    title: "What is your last name?",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionTextInput,
  },
  {
    title: "Your email address?",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionEmailInput,
  },
  {
    title: "What number can we contact you on?  ",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionPhoneInput,
  },
  {
    title: "What volume of deals are you currently doing?  ",
    type: quesitonTypes.CHOICE,
    inputTaker: SurveyQuestionChoiceInput,
    props: {
      choices: [
        { value: "1-2", text: "1-2" },
        { value: "3-5", text: "3-5" },
        { value: "5+", text: "5+" },
      ],
    },
  },

  {
    title: "How did you hear about SimplifyREI?",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionTextInput,
  },
];

export const BasicSurvey = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(
    new Array(questions.length).fill(undefined)
  );
  const handleAnswerSubmit = (index, answer) => {
    let newAnswer = [...answers];
    newAnswer[index] = answer;

    setAnswers(newAnswer);
    handleNext();
  };

  const handleNext = () => {
    if (questionIndex <= questions.length - 2) {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
    }
  };

  let activeQuestion = questions[questionIndex];

  const contentStyle = {
    transform: `translateX(${-100 * questionIndex}%)`,
    transition: `300ms ease-in-out`,
  };

  const allAnswered = answers.findIndex((an) => an === undefined) === -1;

  const submitAnswers = (answers) => {
    alert(answers)
  }

  return (
    <div className="survey-wrapper">
      <div className="questions-list" style={contentStyle}>
        {questions.map((question, index) => (
          <SurveyQuestionItem
            index={index + 1}
            inputTaker={activeQuestion.inputTaker}
            key={`question_${index}`}
            question={question}
            answer={answers[index]}
            onSubmit={(answer) => {
              handleAnswerSubmit(index, answer);
            }}
          />
        ))}
      </div>

      {allAnswered && questionIndex === questions.length - 1 && (
        <Link to="/calendly" onClick={submitAnswers}>
          <div className="survey-submit">
            <span className="btn">Submit</span>
          </div>
        </Link>        
      )}

      <div className="survey-controls">
        <div className="progress">
          {questionIndex + 1} of {questions.length}
        </div>

        <div className="controls">
          <span className="btn prev" onClick={handlePrev}>
            Prev
          </span>
          <span className="btn next" onClick={handleNext}>
            Next
          </span>
        </div>
      </div>
    </div>
  );
};
