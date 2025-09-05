import { SET_QUIZ_ATTEMPT, SET_QUIZ_DETAILS, SET_QUIZ_ID, SET_QUIZ_LIST, SET_QUIZ_LOGIN_EMAIL, SET_QUIZ_LOGIN_PASS, SET_QUIZ_SESSION, SET_QUIZ_SIGNUP_CONF_PASS, SET_QUIZ_SIGNUP_EMAIL, SET_QUIZ_SIGNUP_MOBILE, SET_QUIZ_SIGNUP_NAME, SET_QUIZ_SIGNUP_PASS, SET_QUIZ_SIGNUP_QUALIFICATION, SET_QUIZ_SKIPED, SET_QUIZ_STUDENT_NAME } from "../types/typesQuiz";



const initialState = {
  quizDetails: null,
  quizSession: '',
  quizId: [],

  quiz_login_email: '',
  quiz_login_pass: '',

  quiz_signup_name: '',
  quiz_signup_email: '',
  quiz_signup_mobile: '',
  quiz_signup_qualification: '',
  quiz_signup_pass: '',
  quiz_signup_conf_pass: '',

  set_quiz_student_name:null


};

export default function (state = initialState, action) {
  switch (action.type) {

    case SET_QUIZ_DETAILS:
      return {
        quizDetails: action.payload
      }

    case SET_QUIZ_SESSION:
      return {
        quizSession: action.payload
      }

    case SET_QUIZ_ID:
      return {
        quizId: action.payload
      }

    case SET_QUIZ_LOGIN_EMAIL:
      return {
        quiz_login_email: action.payload
      }

    case SET_QUIZ_LOGIN_PASS:
      return {
        quiz_login_pass: action.payload
      }


    case SET_QUIZ_SIGNUP_NAME:
      return {
        quiz_signup_name: action.payload
      }

    case SET_QUIZ_SIGNUP_EMAIL:
      return {
        quiz_signup_email: action.payload
      }

    case SET_QUIZ_SIGNUP_MOBILE:
      return {
        quiz_signup_mobile: action.payload
      }

    case SET_QUIZ_SIGNUP_QUALIFICATION:
      return {
        quiz_signup_qualification: action.payload
      }

    case SET_QUIZ_SIGNUP_PASS:
      return {
        quiz_signup_pass: action.payload
      }

    case SET_QUIZ_SIGNUP_CONF_PASS:
      return {
        quiz_signup_conf_pass: action.payload
      }

      case SET_QUIZ_STUDENT_NAME:
        return {
          set_quiz_student_name: action.payload
        }

    default:
      return state;
  }
}
