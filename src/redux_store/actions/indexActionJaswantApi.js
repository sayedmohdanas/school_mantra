import Constants, {debugLog} from '../../common/Constants';
import {SET_LOADING} from '../types/types';
import {SET_QUESTION_INDEX, SET_QUESTION_LIST} from '../types/typesJaswant';

//common

export const hitLoginApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)
    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/user_login`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    // debugLog(data)
    let response = await data.json();

    return response;
  };
};

export const hitSignUpApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)
    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/email_signup`,
      {
        method: 'post',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitMobileApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)
    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}school_controller/get_mobile`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const setQuestionsList = quiz_list => dispatch => {
  dispatch({
    type: SET_QUESTION_LIST,
    payload: quiz_list,
  });
};

export const setQuestionsIndex = index => dispatch => {
  dispatch({
    type: SET_QUESTION_INDEX,
    payload: index,
  });
};

export const hitGetDashboardApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_dashboard`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    console.log('ffffffffffffffffff', data);
    let response = await data.json();

    return response;
  };
};

export const hitGetStudentListApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_student_list`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitAddStudentApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/add_student`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitTeacherListApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_teacher_list`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetAttendanceApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_attendance`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetTimetableApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_timetable`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitReportCardListApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_exam_list`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitReportCardMarksApi = param => {
  return async dispatch => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_report_card`,
      {
        method: 'post',
        body: JSON.stringify(param),
      },
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};
