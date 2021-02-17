import React, { useState } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import "./beforeDemo.css";

const quesitonTypes = {
  TEXT_INPUT: 0,
  CHOICE: 1,
};

const SurveyQuestionTextInput = ({ onSubmit }) => {
  const [inp, setInp] = useState("");
  const handleMouseDown = (e) => {
    console.log("fine", e.keyCode);
    if (e.key === "Enter") {
      onSubmit(inp);
    }
  };

  return (
    <div className="input-text-wrapper">
      <input
        onChange={(e) => {
          setInp(e.target.value);
        }}
        type="text"
        className="survey-question-text-input"
        onKeyDown={handleMouseDown}
      />

      <div className="submit-zone">
        <button
          className="btn input-text-btn"
          onClick={() => {
            onSubmit(inp);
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
    </div>
  );
};

const SurveyQuestionChoiceInput = ({ answer, onSubmit, choices }) => {
  console.log("s", answer);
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
  console.log("not", question, answer);
  let title = "henok";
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
    title: "Your email address?",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionTextInput,
  },
  {
    title: "What number can we contact you on?  ",
    type: quesitonTypes.TEXT_INPUT,
    inputTaker: SurveyQuestionTextInput,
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
        <div className="survey-submit">
          <span
            className="btn"
            onClick={() =>
              (window.location = "http://calendly.com/simplifyrei")
            }
          >
            Submit
          </span>
        </div>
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
