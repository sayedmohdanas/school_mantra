import Constants from "../../common/Constants";
import store from "../store";
import { SET_LOADING } from "../types/types";
import { SET_QUIZ_DETAILS, SET_QUIZ_ID, SET_QUIZ_LOGIN_EMAIL, SET_QUIZ_LOGIN_PASS, SET_QUIZ_SESSION, SET_QUIZ_SIGNUP_CONF_PASS, SET_QUIZ_SIGNUP_EMAIL, SET_QUIZ_SIGNUP_MOBILE, SET_QUIZ_SIGNUP_NAME, SET_QUIZ_SIGNUP_PASS, SET_QUIZ_SIGNUP_QUALIFICATION, SET_QUIZ_STUDENT_NAME } from "../types/typesQuiz";

//common
export const setLoading = (isTrue) => (dispatch) => {
  dispatch({
    type: SET_LOADING,
    payload: isTrue,
  });
};






export const hitQuizListApi = (param) => {
  return async (dispatch) => {

    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)
    let data = await fetch(`${Constants.API_BASE_URL}get_question_list`, {
      method: 'post',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'multipart/form-data',
      },
      body: JSON.stringify(param),
    });

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    // debugLog(data)
    let response = await data.json();

    return response;
  };
};


export const hitQuizDetails = (param) => {
  return async (dispatch) => {

    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    let data = await fetch(`${Constants.API_BASE_URL}get_question`, {
      method: 'post',
      body: param,
    });

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};


export const setQuizDetails = (details) => (dispatch) => {
 let data = ''
 let newData = []
 details.map((item,index)=>{
   newData.push({
     ...item, 
     selected_option:false
   })
 })

  dispatch({
    type: SET_QUIZ_DETAILS,
    payload: newData
  })
}

export const setQuizOptionList = (index1) => (dispatch) => {
  let state = store.getState().indexReducerQuiz;
  let data = state.quizDetails;
  let newData = []

  data.map((item, index) => {
    if (index1 == index) {
      newData.push({
        a_id: item.a_id,
        a_type:item.a_type,
        answer:item.answer,
        selected_option: true
      })
    } else {
      newData.push({
        a_id: item.a_id,
        a_type:item.a_type,
        answer:item.answer,
        selected_option: false
      })
    }
  })


  dispatch({
    type: SET_QUIZ_DETAILS,
    payload: newData,
  });
};


export const setQuizSession = (details) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SESSION,
    payload: details
  })
}


export const setQuizID = (quiz_id) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_ID,
    payload: quiz_id
  })
}


export const setQuizLoginEmail = (login_email) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_LOGIN_EMAIL,
    payload: login_email
  })
}

export const setQuizLoginPass = (login_pass) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_LOGIN_PASS,
    payload: login_pass
  })
}


export const setQuizSignupName = (signup_name) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_NAME,
    payload: signup_name
  })
}

export const setQuizSignupEmail = (signup_email) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_EMAIL,
    payload: signup_email
  })
}

export const setQuizSignupMobile = (signup_mobile) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_MOBILE,
    payload: signup_mobile
  })
}

export const setQuizSignupQualification = (signup_qualification) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_QUALIFICATION,
    payload: signup_qualification
  })
}

export const setQuizSignupPass = (signup_pass) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_PASS,
    payload: signup_pass
  })
}

export const setQuizSignupConfPass = (signup_conf_pass) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_SIGNUP_CONF_PASS,
    payload: signup_conf_pass
  })
}

export const setQuizStudentName = (student_name) => (dispatch) => {
  dispatch({
    type: SET_QUIZ_STUDENT_NAME,
    payload: student_name
  })
}

