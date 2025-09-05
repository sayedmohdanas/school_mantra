// import React, {Component} from 'react';
// import {
//   Dimensions,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {connect} from 'react-redux';
// import {bindActionCreators} from 'redux';
// import Colors from '../common/Colors';
// import {debugLog} from '../common/Constants';
// import {myStyle} from '../common/myStyle';
// import FeeScreenHeader from '../components/FeeScreenHeader';
// import {
//   setFeeDetailList,
//   setFeeReceiptDetailList,
//   setInvoiceDetails,
// } from '../redux_store/actions/indexActionAkshita';
// import {
//   hitFeeStatusApi,
//   hitGetFeeReceiptApi,
//   hitInvoiceApi,
// } from '../redux_store/actions/indexActionApi';
// import Share from 'react-native-share';
// import {Loader} from '../components/Loader';

// class FeeScreen1 extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       fee_data: [],
//       currentPosition: 0,
//     };
//   }

//   // api for fee status
//   componentDidMount() {
//     // let params = {
//     //   school: {
//     //     stu_id: 64,
//     //     class: 1,
//     //     session_year: '21-22',
//     //   },
//     // };

//     // this.props.hitFeeStatusApi(params).then(res => {
//     //   debugLog(res.school.fee_months);
//     //   if (res.school.status == 1) {
//     //     // this.setState({fee_data: res.school.fee_months});
//     //     this.props.setFeeDetailList(res.school);
//     //   }
//     // });
//     this.get_student_fee_profile();
//   }

//   // api for download
//   onDownload = item => {
//     let params = {
//       school: {
//         stu_id: 64,
//         fee_txn: 'INV - 1',
//         session_year: '21-22',
//       },
//     };
//     this.props.hitGetFeeReceiptApi(params).then(res => {
//       debugLog('feeReceipt', res.school);
//       this.props.setFeeReceiptDetailList(res.school);
//       this.props.navigation.navigate('FeeSlipMemo');
//     });
//   };

//   // api for invoice header
//   onInvoiceHeader = item => {
//     let params = {
//       school: {
//         stu_id: 64,
//         fee_txn: 'INV - 1',
//         session_year: '21-22',
//       },
//     };
//     this.props.hitGetFeeReceiptApi(params).then(res => {
//       debugLog('feeReceipt', res.school);
//       this.props.setFeeReceiptDetailList(res.school);
//       this.props.navigation.navigate('InvoiceScreen');
//     });
//   };

//   // for share
//   captureAndShareScreenshot = () => {
//     let options = {
//       title: 'Share Title',
//       message: 'Share Message',
//       // url: urlString,
//       // type: 'image/jpeg',
//       type: 'simple/txt',
//     };
//     Share.open(options)
//       .then(res => {
//         console.log(res);
//       })
//       .catch(err => {
//         err && console.log(err);
//       });
//   };

//   // in click View
//   onView = () => {
//     let params = {
//       school: {
//         stu_id: 64,
//         session_year: '21-22',
//       },
//     };
//     this.props.hitInvoiceApi(params).then(res => {
//       if (res.school.status == 1) {
//         this.props.setInvoiceDetails(res.school.invoice);
//         this.props.navigation.navigate('InvoiceListScreen');
//       }
//     });
//   };

//   // update list for colaps view boolean
//   _onPress = position => {
//     this.setState({index: position});
//     let newdata = [];
//     this.state.fee_data.map((item, index) => {
//       if (position == index) {
//         newdata.push({
//           fee_month: item.fee_month,
//           fee_amount: item.fee_amount,
//           // dateTime: item.dateTime,
//           isColaps: !item.isColaps,
//           paid_status: item.paid_status,
//         });
//       } else {
//         newdata.push({
//           fee_month: item.fee_month,
//           fee_amount: item.fee_amount,
//           // dateTime: item.dateTime,
//           isColaps: item.isColaps,
//           paid_status: item.paid_status,
//         });
//       }
//     });
//     this.setState({fee_data: newdata});
//   };

//   // for go back
//   onBack = () => {
//     props.navigation.goBack();
//   };

//   // for changing position
//   nextStep = () => {
//     this.setState({currentPosition: this.state.currentPosition + 1});
//   };

//   onPay = () => {
//     this.props.navigation.navigate('PaymentScreen');
//   };

//   // fee details content
//   renderItem = data => {
//     return (
//       <TouchableOpacity
//         onPress={() => {
//           this._onPress(data.index);
//         }}
//         style={[
//           {
//             marginTop: 12,
//             backgroundColor:
//               data.item.paid_status == 'PAID' ? '#F8FAFF' : 'white',
//             elevation:
//               data.item.paid_status == ''
//                 ? 1
//                 : data.item.paid_status == 'DUE'
//                 ? 1
//                 : 1,
//             borderRadius: 20,
//             paddingVertical: data.item.isColaps ? 0 : 10,
//             marginHorizontal: 25,
//             paddingHorizontal: data.item.isColaps ? 0 : 10,
//             paddingLeft: data.item.isColaps ? 0 : 0,
//             marginBottom: data.index == this.state.fee_data.length - 1 ? 40 : 0,
//           },
//         ]}>
//         {data.item.isColaps != true ? (
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//             }}>
//             {/* indicator */}
//             <View
//               style={{
//                 flexDirection: 'row',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 marginHorizontal: 10,
//               }}>
//               <View
//                 style={{
//                   height: 25,
//                   width: 25,
//                   borderRadius: 100,
//                   marginHorizontal: 10,
//                 }}>
//                 {/* {data.item.paid_status == '' ? (
//                   <View style={{position: 'absolute', elevation: 5}}>
//                     <Image
//                       source={require('../../assets/circle.png')}
//                       style={{height: 24, width: 24, resizeMode: 'contain'}}
//                     />
//                   </View>
//                 ) : data.item.paid_status == 'DUE' ? (
//                   <View style={{position: 'absolute', elevation: 5}}>
//                     <Image
//                       source={require('../../assets/pending.png')}
//                       style={{height: 24, width: 24, resizeMode: 'contain'}}
//                     />
//                   </View>
//                 ) : (
//                   <View style={{position: 'absolute', elevation: 5}}>
//                     <Image
//                       source={require('../../assets/paid.png')}
//                       style={{height: 24, width: 24, resizeMode: 'contain'}}
//                     />
//                   </View>
//                 )} */}
//                 {data.item.paid_installments >= data.item.installment_no ? (
//                   <View style={{position: 'absolute', elevation: 5}}>
//                     <Image
//                       source={require('../../assets/paid.png')}
//                       style={{height: 24, width: 24, resizeMode: 'contain'}}
//                     />
//                   </View>
//                 ) : (
//                   <View style={{position: 'absolute', elevation: 5}}>
//                     <Image
//                       source={require('../../assets/pending.png')}
//                       style={{height: 24, width: 24, resizeMode: 'contain'}}
//                     />
//                   </View>
//                 )}
//               </View>

//               <View
//                 style={{
//                   paddingVertical: data.item.paid_installments == '' ? 10 : 0,
//                 }}>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     {fontSize: 14, color: Colors.grayColor},
//                   ]}>
//                   {this.getMonthName(data.item.deposit_month)}
//                 </Text>
//                 {data.item.paid_installments == '' ? null : (
//                   <Text
//                     style={[
//                       myStyle.textBold,
//                       {
//                         fontSize: 12,
//                         color:
//                           data.item.paid_installments >=
//                           data.item.installment_no
//                             ? '#F2994A'
//                             : 'green',
//                       },
//                     ]}>
//                     {data.item.paid_installments >= data.item.installment_no
//                       ? 'PAID'
//                       : 'DUE'}
//                   </Text>
//                 )}
//               </View>
//             </View>

//             <View style={{flexDirection: 'row'}}>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {fontSize: 14, color: Colors.grayColor, marginRight: 15},
//                 ]}>
//                 {'₹'}
//                 {data.item.fee_amount}
//               </Text>
//               <Image
//                 source={require('../../assets/next_button.png')}
//                 style={{height: 17, width: 17, resizeMode: 'contain'}}
//               />
//             </View>
//           </View>
//         ) : (
//           // Collaps
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//             }}>
//             <View
//               style={{
//                 height: 24,
//                 width: 24,
//                 borderRadius: 100,
//                 marginHorizontal: 10,
//               }}>
//               {data.item.fee_status == 'DUE' ? (
//                 <View style={{position: 'absolute'}}>
//                   <Image
//                     source={require('../../assets/pending.png')}
//                     style={{height: 24, width: 24, resizeMode: 'contain'}}
//                   />
//                 </View>
//               ) : (
//                 <View style={{position: 'absolute'}}>
//                   <Image
//                     source={require('../../assets/paid.png')}
//                     style={{height: 24, width: 24, resizeMode: 'contain'}}
//                   />
//                 </View>
//               )}
//             </View>

//             <View
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 alignSelf: 'center',
//               }}>
//               <View>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     {fontSize: 14, color: Colors.grayColor},
//                   ]}>
//                   {data.item.fee_month}
//                 </Text>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     {
//                       fontSize: 12,
//                       color:
//                         data.item.fee_status == 'DUE' ? '#F2994A' : 'green',
//                     },
//                   ]}>
//                   {data.item.fee_status}
//                 </Text>
//               </View>
//             </View>

//             <View style={{flex: 1, paddingTop: 20}}>
//               {/* indicator */}
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   justifyContent: 'space-between',
//                   paddingHorizontal: 20,
//                 }}>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     {
//                       fontSize: 15,
//                       color: Colors.textDarkColor,
//                       marginRight: 15,
//                     },
//                   ]}>
//                   {'Rs. '}
//                   {data.item.fee_amount}
//                 </Text>
//                 <Image
//                   source={require('../../assets/next_button.png')}
//                   style={{height: 20, width: 20, resizeMode: 'contain'}}
//                 />
//               </View>

//               <View
//                 style={{
//                   flexDirection: 'row',
//                   flex: 1,
//                   height: 50,
//                   marginTop: 10,
//                   borderTopWidth: 1,
//                   borderTopColor: 'gray',
//                   marginLeft: 20,
//                 }}>
//                 <TouchableOpacity
//                   onPress={() => this.captureAndShareScreenshot()}
//                   style={[
//                     {flex: 1, justifyContent: 'center', alignItems: 'center'},
//                   ]}>
//                   <Text style={[styles.status, {color: Colors.grayColor}]}>
//                     {'Share'}
//                   </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={() => this.onDownload()}
//                   style={[
//                     {
//                       flex: 1,
//                       justifyContent: 'center',
//                       alignItems: 'center',
//                       borderLeftWidth: 1,
//                       borderLeftColor: 'gray',
//                     },
//                   ]}>
//                   <Text style={[styles.status, {color: Colors.grayColor}]}>
//                     {'Download'}
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         )}
//       </TouchableOpacity>
//     );
//   };

//   onBack = () => {
//     this.props.navigation.goBack();
//   };

//   onFeeStructure = () => {
//     this.props.navigation.navigate('FeeStructureScreenMemo');
//   };

//   // due fee content

//   listHeaderItem = data => {
//     return (
//       <View>
//         {this.listFooterItem()}
//         <View
//           style={{
//             marginHorizontal: 25,
//             backgroundColor: Colors.whiteText,
//             elevation: 3,
//             borderRadius: 20,
//             marginTop: 11,
//           }}>
//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               padding: 12,
//               marginLeft: 10,
//             }}>
//             <View>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {color: Colors.textColor, fontSize: 15},
//                 ]}>
//                 {this.props.feeDetailList &&
//                 this.props.feeDetailList.length != 0 &&
//                 this.props.feeDetailList.fee_due
//                   ? this.props.feeDetailList.fee_due.title
//                   : null}{' '}
//               </Text>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {color: Colors.grayColor, fontSize: 12},
//                 ]}>
//                 {this.props.feeDetailList &&
//                 this.props.feeDetailList.length != 0 &&
//                 this.props.feeDetailList.fee_due
//                   ? this.props.feeDetailList.fee_due.months
//                   : null}{' '}
//               </Text>
//             </View>

//             <TouchableOpacity
//               style={{
//                 backgroundColor: '#000D83',
//                 paddingHorizontal: 26,
//                 paddingVertical: 10,
//                 borderRadius: 10,
//               }}
//               onPress={() => this.onPay()}>
//               <Text
//                 style={[myStyle.textNormal, {color: 'white', fontSize: 14}]}>
//                 {'PAY'}{' '}
//               </Text>
//             </TouchableOpacity>
//           </View>

//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginLeft: 10,
//               paddingHorizontal: 10,
//               paddingBottom: 7,
//               borderTopWidth: 1,
//               borderTopColor: 'lightgray',
//             }}>
//             <View style={{flexDirection: 'row', marginTop: 5}}>
//               <Image
//                 source={require('../../assets/pending.png')}
//                 style={{
//                   height: 18,
//                   width: 18,
//                   resizeMode: 'contain',
//                   marginRight: 5,
//                 }}
//               />
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {color: Colors.grayColor, fontSize: 13},
//                 ]}>
//                 {'Pending'}{' '}
//               </Text>
//             </View>

//             <TouchableOpacity style={{marginTop: 5}}>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {color: Colors.textColor, fontSize: 14},
//                 ]}>
//                 {'₹'}
//                 {this.props.feeDetailList &&
//                 this.props.feeDetailList.length != 0 &&
//                 this.props.feeDetailList.fee_due
//                   ? this.props.feeDetailList.fee_due.amount
//                   : null}{' '}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     );
//   };

//   // invoice details
//   listFooterItem = data => {
//     return (
//       <TouchableOpacity
//         onPress={() => this.onInvoiceHeader()}
//         style={{
//           marginHorizontal: 25,
//           backgroundColor: 'white',
//           elevation: 3,
//           borderRadius: 20,
//           marginTop: 12,
//         }}>
//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             paddingHorizontal: 20,
//             paddingVertical: 10,
//           }}>
//           <View style={{flexDirection: 'row', alignItems: 'center'}}>
//             <View
//               style={{
//                 paddingHorizontal: 10,
//                 paddingVertical: 15,
//                 marginRight: 15,
//                 borderWidth: 1,
//                 borderColor: '#219653',
//                 borderRadius: 20,
//               }}>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {color: '#219653', fontSize: 12, textAlign: 'center'},
//                 ]}>
//                 {this.props.feeDetailList &&
//                 this.props.feeDetailList.length !== 0 &&
//                 this.props.feeDetailList.invoice.length !== 0
//                   ? this.props.feeDetailList.invoice[0].invoice_status
//                   : ''}
//               </Text>
//             </View>

//             <Text style={[myStyle.textNormal, {fontSize: 14}]}>
//               {this.props.feeDetailList &&
//               this.props.feeDetailList.length !== 0 &&
//               this.props.feeDetailList.invoice.length !== 0
//                 ? this.props.feeDetailList.invoice[0].invoice_number
//                 : ''}
//             </Text>
//             <Text style={[myStyle.textNormal, {fontSize: 14}]}>
//               {this.props.feeDetailList &&
//               this.props.feeDetailList.length !== 0 &&
//               this.props.feeDetailList.invoice.length !== 0
//                 ? this.props.feeDetailList.invoice[0].invoice_date
//                 : ''}
//             </Text>
//           </View>

//           <View style={{flexDirection: 'row', alignItems: 'center'}}>
//             <Text style={[myStyle.textNormal, {fontSize: 14}]}>
//               {'₹'}
//               {this.props.feeDetailList && this.props.feeDetailList.length != 0
//                 ? this.props.feeDetailList.invoice[0].invoice_amount
//                 : ''}{' '}
//             </Text>
//             <Image
//               source={require('../../assets/next_button.png')}
//               style={{height: 20, width: 20, resizeMode: 'contain'}}
//             />
//           </View>
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             paddingHorizontal: 20,
//             borderTopWidth: 1,
//             borderTopColor: 'lightgray',
//           }}>
//           <TouchableOpacity
//             onPress={() => this.captureAndShareScreenshot()}
//             style={{flex: 1, alignItems: 'center', paddingVertical: 8}}>
//             <Text style={[myStyle.textNormal, {fontSize: 14}]}>{'Share'} </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={this.onView}
//             style={{
//               flex: 1,
//               borderLeftWidth: 1,
//               borderColor: 'lightgray',
//               alignItems: 'center',
//               paddingVertical: 8,
//             }}>
//             <Text style={[myStyle.textNormal, {fontSize: 14}]}>{'View'} </Text>
//           </TouchableOpacity>
//         </View>
//       </TouchableOpacity>
//     );
//   };
//   async get_student_fee_profile() {
//     let headersList = {
//       Accept: '*/*',
//       'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
//       'Content-Type': 'application/json',
//     };

//     let bodyContent = JSON.stringify({reg_no: '29'});

//     let response = await fetch(
//       'http://192.168.29.136:5500/v1/get-student-fee-profile',
//       {
//         method: 'POST',
//         body: bodyContent,
//         headers: headersList,
//       },
//     );

//     let data = await response.json();
//     this.setState({fee_data: data});
//   }
//   async get_student_fee_details() {
//     let headersList = {
//       Accept: '*/*',
//       'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
//       'Content-Type': 'application/json',
//     };
//     let bodyContent = JSON.stringify({
//       reg_no: '29',
//       months: ['10', '11', '12'],
//       class_id: 2,
//       transport_opt: false,
//       paid_subject: false,
//       s_type: 1,
//     });

//     let response = await fetch(
//       'http://192.168.29.136:5500/v1/get-student-fee-details',
//       {
//         method: 'POST',
//         body: bodyContent,
//         headers: headersList,
//       },
//     );
//     let data = await response.text();
//     console.log(data);
//   }
//   // componentDidMount() {
//   //   this.get_student_fee_profile();
//   // }
//   getMonthName(monthNumber) {
//     const date = new Date();
//     date.setMonth(monthNumber - 1);

//     return date.toLocaleString('en-US', {month: 'long'});
//   }
//   render() {
//     return (
//       <View style={{backgroundColor: Colors.backgroundColor, flex: 1}}>
//         <FeeScreenHeader
//           onBack={() => this.onBack()}
//           student_profile={{uri: this.props.students_details.profile_pic}}
//           student_name={this.props.students_details.student_name}
//           school_name={this.props.students_details.school_name}
//           school_address={this.props.students_details.school_address}
//           onFeeStructure={() => this.onFeeStructure()}
//         />

//         <FlatList
//           contentContainerStyle={{paddingBottom: 80}}
//           data={this.state.fee_data}
//           renderItem={this.renderItem}
//           ListHeaderComponent={this.listHeaderItem}
//           keyExtractor={(item, index) => 'key' + index}
//           showsVerticalScrollIndicator={false}
//         />

//         {this.props.isLoading ? <Loader /> : null}
//       </View>
//     );
//   }
// }
// const {width, height} = Dimensions.get('window');
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.backgroundColor,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   header: {
//     height: 80,
//     padding: 10,
//     paddingHorizontal: 20,
//     backgroundColor: Colors.backgroundColor,
//     elevation: 3,
//     justifyContent: 'space-between',
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderBottomRightRadius: 20,
//     borderBottomLeftRadius: 20,
//   },

//   indicatorContainer: {
//     flex: 1,
//     padding: 20,
//   },
//   downloadBtn: {
//     backgroundColor: '#EEEEEE',
//     alignItems: 'center',
//     justifyContent: 'center',
//     alignSelf: 'baseline',
//   },
//   labelContainer: {
//     marginTop: 5,
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//     marginHorizontal: 20,
//     backgroundColor: 'white',
//     elevation: 0.5,
//     borderRadius: 20,
//     alignSelf: 'center',
//     // left:-20
//   },
//   labelText: {
//     fontSize: 20,
//     color: Colors.headerText,
//     fontWeight: 'bold',
//   },
//   status: {
//     fontSize: 15,
//     color: Colors.grayColor,
//   },
//   nextBtn: {
//     alignSelf: 'flex-end',
//     marginBottom: 50,
//   },
//   text: {
//     color: 'red',
//     fontSize: 18,
//   },
// });

// const mapStateToProps = state => {
//   const common = state.indexReducer;
//   const Jaswant = state.indexReducerJaswant;
//   const akshita = state.indexReducerAkshita;

//   return {
//     feeDetailList: akshita.feeDetailList,
//     students_details: common.students_details,
//     isLoading: common.isLoading,
//   };
// };

// const mapDispatchToProps = dispatch => {
//   return bindActionCreators(
//     {
//       setFeeDetailList: list => setFeeDetailList(list),
//       hitFeeStatusApi: param => hitFeeStatusApi(param),
//       setInvoiceDetails: list => setInvoiceDetails(list),
//       hitInvoiceApi: param => hitInvoiceApi(param),

//       // for invoice
//       hitGetFeeReceiptApi: param => hitGetFeeReceiptApi(param),
//       setFeeReceiptDetailList: list => setFeeReceiptDetailList(list),
//     },
//     dispatch,
//   );
// };

// export const FeeScreen1Memo = connect(
//   mapStateToProps,
//   mapDispatchToProps,
// )(React.memo(FeeScreen1));
// Example to Create Step by Step Walkthrough in any React Native App
// https://aboutreact.com/step-by-step-app-introduction-in-react-native/

// import React in our code
import React, {useState, useEffect} from 'react';

// import all the components we are going to use
import {
  SafeAreaView,
  StyleSheet,
  Text,
  Image,
  View,
  TouchableOpacity,
  Switch,
} from 'react-native';

// For Step by Step Walkthrough
import {
  copilot,
  walkthroughable,
  CopilotStep
} from 'react-native-copilot';

const App = (props) => {
  const [secondStepActive, setSecondStepActive] = useState(true);

  useEffect(() => {
    //setting a function to handle the step change event
    props.copilotEvents.on('stepChange', handleStepChange);
    //To start the step by step Walk through
    props.start();
  }, []);

  const handleStepChange = (step) => {
    //Handler, in case we want to handle the step change
    console.log(`Current step is: ${step.name}`);
  };

  //Making a WalkthroughableText
  const WalkthroughableText = walkthroughable(Text);
  //Making a WalkthroughableImage
  const WalkthroughableImage = walkthroughable(Image);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {/*Step 1 to show the heading*/}
        <CopilotStep
          text="This is the heading with some style"
          order={1}
          name="firstUniqueKey">
          <WalkthroughableText style={styles.title}>
            Example of App Introduction Tour in React Native
          </WalkthroughableText>
        </CopilotStep>
        {/*Step 3 to show the Image*/}
        <CopilotStep 
          text="This is a image"
          order={3}
          name="thirdUniqueKey">
          <WalkthroughableImage
            source={{
              uri:
                'https://raw.githubusercontent.com/AboutReact/sampleresource/master/react_logo.png',
            }}
            style={styles.profilePhoto}
          />
        </CopilotStep>
        {/*Step 2 to show the normal text*/}
        <View style={styles.activeSwitchContainer}>
          <CopilotStep
            active={secondStepActive}
            text="This is simple text without style"
            order={2}
            name="SecondUniqueKey">
            <WalkthroughableText>
              Default text without style which can be skiped
              after disabling the switch
            </WalkthroughableText>
          </CopilotStep>
          <View style={{flexGrow: 1}} />
          <Switch
            onValueChange={(secondStepActive) =>
              setSecondStepActive(secondStepActive)
            }
            value={secondStepActive}
          />
        </View>
        {/*Button to start the walkthrough*/}
        <View style={styles.middleView}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => props.start()}>
            <Text style={styles.buttonText}>
              START APP INTRODUCTION TOUR
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default copilot({
  animated: true, // Can be true or false
  overlay: 'svg', // Can be either view or svg
})(App);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    margin: 20,
  },
  profilePhoto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginVertical: 20,
  },
  middleView: {
    flex: 1,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#2980b9',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  activeSwitchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
});