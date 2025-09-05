import Constants, { API_BASE_URL, API_QUIZ_URL, debugLog } from "../../common/Constants";
import { SET_LOADING } from "../types/types";

// JASWANT
// notification
export const hitNotification = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let response = await fetch(
      Constants.API_NODE_URL + "get-st-notifications",
      {
        method: "POST",
        body: param,
        headers: headersList,
      }
    );

    let data = await response.json();
    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    return data;
  };
};
export const hitLeaveRequest = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    let data = await fetch(`${Constants.API_NODE_URL}create-st-leaves`, {
      method: "post",
      body: JSON.stringify(param),
    });

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitAddParentFeedBack = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    let data = await fetch(`${Constants.API_NODE_URL}add-parent-feedBack`, {
      method: "post",
      body: JSON.stringify(param),
    });

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

// calander api
export const hitGetAttendanceApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_attendance`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetDashboardApi = (param) => {
  return async (dispatch) => {
    // dispatch({
    //   type: SET_LOADING,
    //   payload: true,
    // });
    // debugLog(param)
    debugLog(Constants.API_BASE_URL_PHP + "user_controller/get_dashboard");
    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_dashboard`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    // dispatch({
    //   type: SET_LOADING,
    //   payload: false,
    // });
    let response = await data.json();

    return response;
  };
};

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++=

export const hitLoginApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    let headersList = {
      Accept: "*/*",
      "User-Agent": "Thunder Client (https://www.thunderclient.com)",
      "Content-Type": "application/json",
    };

    let bodyContent = JSON.stringify({
      user_name: "testing.S6",
      password: "TdQ1uvK",
    });

    let response = await fetch("http://192.168.29.136:5500/v1/student-login", {
      method: "POST",
      body: bodyContent,
      headers: headersList,
    });

    console.log(response.json());
    return response;
  };
};

export const hitSignUpApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    debugLog(param);
    debugLog(`${Constants.API_BASE_URL_PHP}user_controller/email_signup`);
    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/email_signup`,
      {
        method: "post",
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetTimetableApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_timetable`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitTeacherListApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_teacher_list`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetStudentListApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_student_list`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitAddStudentApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/add_student`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitFeeStatusApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_fee_status`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitInvoiceApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_invoice`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetFeeReceiptApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_fee_reciept`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetFeeStructureApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_fee_structure`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

// quiz
export const hitGetQuestionListApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var raw = JSON.stringify({
      session_id: param,
    });

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    let data = await fetch(
      `${API_QUIZ_URL}get_question_list`,
      requestOptions
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });

    let response = await data.json();

    return response;
  };
};

export const hitSaveAnswerApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(param),
      redirect: "follow",
    };

    // debugLog(param)
    let data = await fetch(
      `${API_QUIZ_URL}save_answer`,
      requestOptions
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitExamInfoApi = (param) => {
  return async (dispatch) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(param),
      redirect: "follow",
    };

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/exam_info`,
      requestOptions
    );
    let response = await data.json();

    return response;
  };
};

export const hitAlotExamApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(param),
      redirect: "follow",
    };

    let data = await fetch(
      `${Constants.API_BASE_URL}allot_exam`,
      requestOptions
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGetQuestionApi = (param) => {
  return async (dispatch) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(param),
      redirect: "follow",
    };

    let data = await fetch(
      `${API_QUIZ_URL}get_question`,
      requestOptions
    );

    let response = await data.json();

    return response;
  };
};

export const hitReportCardListApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_exam_list`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitReportCardMarksApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_report_card`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitSchoolInfoApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_school_info`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitGalleryApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_photo_gallery`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitEventListApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_event_list`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};

export const hitEventDetailApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(
      `${Constants.API_BASE_URL_PHP}user_controller/get_event_detail`,
      {
        method: "post",
        body: JSON.stringify(param),
      }
    );

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};
export const hitgetresultApi = (param) => {
  return async (dispatch) => {
    dispatch({
      type: SET_LOADING,
      payload: true,
    });
    // debugLog(param)

    let data = await fetch(`${API_BASE_URL}get-user-result`, {
      method: "post",
      body: JSON.stringify(param),
    });

    dispatch({
      type: SET_LOADING,
      payload: false,
    });
    let response = await data.json();

    return response;
  };
};
