import {SET_LOADING} from '../types/types';
import {
  SET_STUDENTS_LIST,
  SET_ELEARNING_QUIZ_DESC,
  SET_TEACHER_LIST,
  SET_IS_COLLAPSIBLE,
  SET_INDEX,
  SET_STUDENT_DETAILS,
  RANDOM_NUM_OTP,
  SET_PAYMENT_RECORD_LIST,
  DAYS_LIST,
  TIMETABLE_LIST,
  HOLIDAY_LIST,
  GALLERY_LIST,
  GALLERY_PAGER,
  SET_SELECTED_GALLERY_LIST,
  SET_GALLERY_IMAGE,
  SET_GALLERY_IMAGE_DETAILS,
  EVENT_LIST,
  SET_EVENT_DETAILS,
  SET_ELEARNING_LIST,
  SET_ELEARNING_SYLLABUS_LIST,
  SET_QUIZ_COMPLEXITY,
  SET_QUIZ_LIST,
  SET_QUIZ_RESULT_LIST,
  SET_QUIZ_SOLUTION_LIST,
  SET_LOGIN_RESPONSE,
  SET_ADD_STUDENT_LIST,
  SET_FEE_LIST,
  SET_INVOICE_LIST,
  SET_FEE_RECEIPT_LIST,
  SET_FEE_STRUCTURE_LIST,
  SET_SCHOOL_DETAIL_LIST,
  SET_CLASS_TEACHER_DETAILS,
  SET_TOTAL_PAY_AMOUNT,
  SET_ATTENDENCE_DATA
} from '../types/typesAkshita';

const initialState = {
  is_loading: false,
  students_list: [
    {
      name: 'Akshita',
      school: 'CMS Rajajipuram',
      class: '8B',
      location_status: 'In school',
      profile: require('../../../assets/profile.png'),
    },
    {
      name: 'Nancy',
      school: 'CMS Rajajipuram',
      class: '8B',
      location_status: 'In Bus',
      profile: require('../../../assets/student2.png'),
    },
    {
      name: 'Richard',
      school: 'CMS Rajajipuram',
      class: '8B',
      location_status: 'In school',
      profile: require('../../../assets/teacher.png'),
    },
  ],

  is_collapsible: false,
  index1: '',

  report_list: [
    {
      report_date: '1 May',
      report_subject: 'English',
      report_marks: '87',
      report_total: '100',
      report_grade: 'A',
    },
    {
      report_date: '4 May',
      report_subject: 'Maths',
      report_marks: '52',
      report_total: '100',
      report_grade: 'B',
    },
    {
      report_date: '10 May',
      report_subject: 'Chemistry',
      report_marks: '96',
      report_total: '100',
      report_grade: 'A',
    },
    {
      report_date: '14 May',
      report_subject: 'Biology',
      report_marks: '83',
      report_total: '100',
      report_grade: 'A',
    },
    {
      report_date: '18 May',
      report_subject: 'History',
      report_marks: '74',
      report_total: '100',
      report_grade: 'A',
    },
    {
      report_date: '29 May',
      report_subject: 'Art',
      report_marks: '99',
      report_total: '100',
      report_grade: 'A',
    },
    {
      report_date: '5 June',
      report_subject: 'Music',
      report_marks: '86',
      report_total: '100',
      report_grade: 'A',
    },
  ],
  payment_record: [
    {fee_type: `Cultural Activities`, fee: '₹ 200'},
    {fee_type: 'Development Fee', fee: '₹ 60'},
    {fee_type: 'Electricity Generator', fee: '₹ 600'},
    {fee_type: 'Games Fee', fee: '₹ 100'},
    {fee_type: 'Lab Fee', fee: '₹ 20'},
    {fee_type: 'Science Fee', fee: '₹ 250'},
    {fee_type: 'Term Fee', fee: '₹ 1200'},
    {fee_type: 'Tution Fee', fee: '₹ 1400'},
  ],

  days_list: [
    {
      day_name: 'Mon',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Tue',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Wed',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Thu',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Fri',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Sat',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
    {
      day_name: 'Sun',
      timetable_list: [
        {
          subject_name: 'Chemistry',
          subject_timing: '09:30am - 10:00am',
          teacher_name: 'Natasha Will',
          teacher_icon: require('../../../assets/teacher3.png'),
          period_no: 'Period 3',
        },
        {
          lunch_break: 'Lunch Break',
          lunch_timing: '10:00am - 10:30am',
          teacher_icon: require('../../../assets/lunch_break.png'),
        },
        {
          subject_name: 'Mathematics',
          subject_timing: '10:30am - 11:00am',
          teacher_name: 'Satyanand',
          teacher_icon: require('../../../assets/teacher4.png'),
          period_no: 'Period 4',
        },
      ],
    },
  ],

  timetable_list: [
    {
      subject_name: 'English',
      subject_timing: '08:30am - 09:00am',
      teacher_name: 'Cherise James',
      teacher_icon: require('../../../assets/teacher6.png'),
      period_no: 'Period 1',
    },
    {
      subject_name: 'Physics',
      subject_timing: '09:00am - 09:30am',
      teacher_name: 'Robert J.',
      teacher_icon: require('../../../assets/teacher2.png'),
      period_no: 'Period 2',
    },
    {
      subject_name: 'Chemistry',
      subject_timing: '09:30am - 10:00am',
      teacher_name: 'Natasha Will',
      teacher_icon: require('../../../assets/teacher3.png'),
      period_no: 'Period 3',
    },
    {
      lunch_break: 'Lunch Break',
      lunch_timing: '10:00am - 10:30am',
      teacher_icon: require('../../../assets/lunch_break.png'),
    },
    {
      subject_name: 'Mathematics',
      subject_timing: '10:30am - 11:00am',
      teacher_name: 'Satyanand',
      teacher_icon: require('../../../assets/teacher4.png'),
      period_no: 'Period 4',
    },
    {
      subject_name: 'Computer Science',
      subject_timing: '11:30am - 12:00am',
      teacher_name: 'Robert D.',
      teacher_icon: require('../../../assets/teacher5.png'),
      period_no: 'Period 5',
    },
  ],

  holiday_list: [
    {
      festival: 'Diwali',
      festival_date: '14th November',
      festival_day: 'Saturday',
    },
    {
      festival: 'Govardhan Puja',
      festival_date: '15th November',
      festival_day: 'Sunday',
    },
    {
      festival: 'Bhaiya Dooj',
      festival_date: '18th November',
      festival_day: 'Monday',
    },
  ],
  students_details: null,

  random_num: '',

  gallery_list: [],

  gallery_pager: [
    {image: require('../../../assets/gallery1.png')},
    {image: require('../../../assets/gallery1.png')},
    {image: require('../../../assets/gallery1.png')},
  ],
  selectedGalleryList: [],
  galleryImageDetails: null,

  eventList: [
    {
      upcoming: [
        {
          event_month: 'AUG',
          event_date: '20',
          event_name: 'Football Competition',
          event_timing: '08:30 AM - 09:00 PM',
          event_address: 'Indira Nagar, Lucknow',
        },
        {
          event_month: 'AUG',
          event_date: '25',
          event_name: 'Seminar',
          event_timing: '10:00 AM to 01:00 PM',
          event_address: 'Indira Nagar, Lucknow',
        },
      ],
    },
    {
      past: [
        {
          event_month: 'JULY',
          event_date: '30',
          event_name: 'Football Competition',
          event_timing: '08:30 AM - 09:00 PM',
          event_address: 'Indira Nagar, Lucknow',
        },
        {
          event_month: 'JUNE',
          event_date: '15',
          event_name: 'Seminar',
          event_timing: '10:00 AM to 01:00 PM',
          event_address: 'Indira Nagar, Lucknow',
        },
      ],
    },
  ],
  eventDetails: null,

  eLearningList: [
    {
      subject_name: 'English',
      chapters: '15 Chapters',
      syllabus: [
        {
          chapter_name: 'Chapter 1 Name',
          chapter_desc:
            'eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi',
          chapter_video: [{}],
          chapter_quiz: [
            {
              quiz_desc: 'desc of quiz',
              quiz_instruction: `eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
            Praesentium voluptatum eleniti atque corrupti
            quos dolores et quas molestias excepturi
            eos et accusamus et iusto odio dignissimos
            Praesentium voluptatum eleniti atque corrupti
            quos dolores et quas molestias excepturi`,
            },
          ],

          help: 'Get Expert Help',
        },
        {
          chapter_name: 'Chapter 2 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 3 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 4 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 5 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 6 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 7 Name',
          chapter_desc: 'Detail about this chapter',
        },
      ],
    },
    {
      subject_name: 'Hindi',
      chapters: '12 Chapters',
      syllabus: [
        {
          chapter_name: 'Chapter 1 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 2 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 3 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 4 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 5 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 6 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 7 Name',
          chapter_desc: 'Detail about this chapter',
        },
      ],
    },
    {
      subject_name: 'Maths',
      chapters: '18 Chapters',
      syllabus: [
        {
          chapter_name: 'Chapter 1 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 2 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 3 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 4 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 5 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 6 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 7 Name',
          chapter_desc: 'Detail about this chapter',
        },
      ],
    },
    {
      subject_name: 'Physics',
      chapters: '17 Chapters',
      syllabus: [
        {
          chapter_name: 'Chapter 1 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 2 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 3 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 4 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 5 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 6 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 7 Name',
          chapter_desc: 'Detail about this chapter',
        },
      ],
    },
    {
      subject_name: 'Chemistry',
      chapters: '19 Chapters',
      syllabus: [
        {
          chapter_name: 'Chapter 1 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 2 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 3 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 4 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 5 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 6 Name',
          chapter_desc: 'Detail about this chapter',
        },
        {
          chapter_name: 'Chapter 7 Name',
          chapter_desc: 'Detail about this chapter',
        },
      ],
    },
  ],
  eLearningSyllabusList: null,
  // eLearningQuizDesc: null,
  quizComplexity: [
    {
      type: 'Simple',
      is_selected: true,
    },
    {
      type: 'Moderate',
      is_selected: false,
    },
    {
      type: 'Hard',
      is_selected: false,
    },
  ],

  quizNumberList: [
    {
      number: 1,
    },
    {
      number: 2,
    },
    {
      number: 3,
    },
    {
      number: 4,
    },
    {
      number: 5,
    },
    {
      number: 6,
    },
    {
      number: 7,
    },
    {
      number: 8,
    },
    {
      number: 9,
    },
    {
      number: 10,
    },
    {
      number: 11,
    },
    {
      number: 12,
    },
    {
      number: 13,
    },
    {
      number: 14,
    },
    {
      number: 15,
    },
    {
      number: 16,
    },
    {
      number: 17,
    },
    {
      number: 18,
    },
    {
      number: 19,
    },
    {
      number: 20,
    },
  ],
  quizResultList: {
    current_rank: '1',
    attempt: '28/30',
    skip: 2,
    wrong: 12,
    percentage: '91%',
    remark: 'Keep it up!',
  },

  quizSolutionList: [],

  loginInfo: null,
  addStudentList: null,

  // FEE SCREEN
  feeDetailList: [],
  invoiceList: [],
  feeReceiptDetailsList: [],
  feeStructureList: [],

  //SCHOOL DETAILS SCREEN
  schoolDetailsList: [],
  // teacher var
  teacher_list: [],
  classTeacherDetails: {},
  total_pay_amt:0,
  attendence_data:[],
};
export default function (state = initialState, action) {
  switch (action.type) {
    // -----------------

    // ---------------
    case SET_ATTENDENCE_DATA:{
      return{
        ...state,
        attendence_data:action.payload
      }
    }
    case SET_LOADING:
      return {
        ...state,
        is_loading: action.payload,
      };

    case SET_IS_COLLAPSIBLE:
      return {
        ...state,
        is_collapsible: action.payload,
      };
      case SET_TOTAL_PAY_AMOUNT:
        return {
          ...state,
          total_pay_amt: action.payload,
        };
    case SET_INDEX:
      return {
        ...state,
        index1: action.payload,
      };
    case SET_STUDENT_DETAILS:
      return {
        ...state,
        students_details: action.payload,
      };

    case RANDOM_NUM_OTP:
      return {
        ...state,
        random_num: action.payload,
      };

    case SET_PAYMENT_RECORD_LIST:
      return {
        ...state,
        payment_record: action.payload,
      };

    case DAYS_LIST:
      return {
        ...state,
        days_list: action.payload,
      };
    case TIMETABLE_LIST:
      return {
        ...state,
        timetable_list: action.payload,
      };

    case HOLIDAY_LIST:
      return {
        ...state,
        holiday_list: action.payload,
      };

    case GALLERY_LIST:
      return {
        ...state,
        gallery_list: action.payload,
      };
    case GALLERY_PAGER:
      return {
        ...state,
        gallery_pager: action.payload,
      };

    case SET_SELECTED_GALLERY_LIST:
      return {
        ...state,
        selectedGalleryList: action.payload,
      };

    case SET_GALLERY_IMAGE_DETAILS:
      return {
        ...state,
        galleryImageDetails: action.payload,
      };

    case EVENT_LIST:
      return {
        ...state,
        eventList: action.payload,
      };
    case SET_EVENT_DETAILS:
      return {
        ...state,
        eventDetails: action.payload,
      };
    case SET_ELEARNING_LIST:
      return {
        ...state,
        eLearningList: action.payload,
      };
    case SET_ELEARNING_SYLLABUS_LIST:
      return {
        ...state,
        eLearningSyllabusList: action.payload,
      };
    case SET_ELEARNING_QUIZ_DESC:
      return {
        ...state,
        eLearningQuizDesc: action.payload,
      };
    case SET_QUIZ_COMPLEXITY:
      return {
        quizComplexity: action.payload,
      };
    // teacher cases
    case SET_TEACHER_LIST:
      return {
        ...state,
        teacher_list: action.payload,
      };

    case SET_CLASS_TEACHER_DETAILS:
      return {
        ...state,
        classTeacherDetails: action.payload,
      };
    case SET_QUIZ_RESULT_LIST:
      return {
        quizResultList: action.payload,
      };

    case SET_QUIZ_SOLUTION_LIST:
      return {
        quizSolutionList: action.payload,
      };

    //login

    case SET_LOGIN_RESPONSE:
      return {
        loginInfo: action.payload,
      };

    case SET_ADD_STUDENT_LIST:
      return {
        addStudentList: action.payload,
      };
    // FEE SCREEN VAR
    case SET_FEE_LIST:
      return {
        ...state,
        feeDetailList: action.payload,
      };

    case SET_INVOICE_LIST:
      return {
        ...state,
        invoiceList: action.payload,
      };

    case SET_FEE_RECEIPT_LIST:
      return {
        ...state,
        feeReceiptDetailsList: action.payload,
      };

    case SET_FEE_STRUCTURE_LIST:
      return {
        ...state,
        feeStructureList: action.payload,
      };

    case SET_SCHOOL_DETAIL_LIST:
      return {
        ...state,
        schoolDetailsList: action.payload,
      };

    default:
      return state;
  }
}
