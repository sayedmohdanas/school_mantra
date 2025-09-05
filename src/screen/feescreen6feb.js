// ///////++++++++++++++\\\\\\\\\\\\\
// import React, { Component } from "react";
// import {
//   Alert,
//   Dimensions,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { connect } from "react-redux";
// import { bindActionCreators } from "redux";
// import Colors from "../common/Colors";
// import Constants, { debugLog } from "../common/Constants";
// import { myStyle } from "../common/myStyle";
// import FeeScreenHeader from "../components/FeeScreenHeader";
// import {
//   setFeeDetailList,
//   setFeeReceiptDetailList,
//   setInvoiceDetails,
//   settotalpayamount,
// } from "../redux_store/actions/indexActionAkshita";
// import {
//   hitFeeStatusApi,
//   hitGetFeeReceiptApi,
//   hitInvoiceApi,
// } from "../redux_store/actions/indexActionApi";
// import Share from "react-native-share";
// import { Loader } from "../components/Loader";
// class FeeScreen1 extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       fee_data: [],
//       currentPosition: 0,
//       amt: [],
//       totalAmount: 0,
//       late_fee: 0,
//       loader:false,
//     };
//   }
//   // api for fee status
//   componentDidMount() {
//     this.get_student_fee_profile();
//   }
//   // api for download
//   onDownload = (item) => {
//     let params = {
//       school: {
//         stu_id: 64,
//         fee_txn: "INV - 1",
//         session_year: "21-22",
//       },
//     };
//     this.props.hitGetFeeReceiptApi(params).then((res) => {
//       debugLog("feeReceipt", res.school);
//       this.props.setFeeReceiptDetailList(res.school);
//       this.props.navigation.navigate("FeeSlipMemo");
//     });
//   };
//   // api for invoice header
//   onInvoiceHeader = (item) => {
//     let params = {
//       school: {
//         stu_id: 64,
//         fee_txn: "INV - 1",
//         session_year: "21-22",
//       },
//     };
//     this.props.hitGetFeeReceiptApi(params).then((res) => {
//       debugLog("feeReceipt", res.school);
//       this.props.setFeeReceiptDetailList(res.school);
//       this.props.navigation.navigate("InvoiceScreen");
//     });
//   };

//   // for share
//   captureAndShareScreenshot = () => {
//     let options = {
//       title: "Share Title",
//       message: "Share Message",
//       // url: urlString,
//       // type: 'image/jpeg',
//       type: "simple/txt",
//     };
//     Share.open(options)
//       .then((res) => {
//         console.log(res);
//       })
//       .catch((err) => {
//         err && console.log(err);
//       });
//   };

//   // in click View
//   onView = () => {
//     let params = {
//       school: {
//         stu_id: 64,
//         session_year: "21-22",
//       },
//     };
//     this.props.hitInvoiceApi(params).then((res) => {
//       if (res.school.status == 1) {
//         this.props.setInvoiceDetails(res.school.invoice);
//         this.props.navigation.navigate("InvoiceListScreen");
//       }
//     });
//   };

//   // update list for colaps view boolean
//   _onPress = (position) => {
//     this.setState({ index: position });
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
//     this.setState({ fee_data: newdata });
//   };

//   // for go back
//   onBack = () => {
//     props.navigation.goBack();
//   };

//   // for changing position
//   nextStep = () => {
//     this.setState({ currentPosition: this.state.currentPosition + 1 });
//   };

//   onPay = (a) => {
//     this.props.navigation.navigate("PaymentScreen", {
//       fee_month: a,
// fee_data: this.state.fee_data,
// late_fine_data: this.state.late_fee,
//     });
//   };
//   processData(data) {
//     let flag_status = 1;  // Initialize flag_status

//     for (const item of data) {
//         const installmentMonths = item.installment_months;
//         if (!installmentMonths) continue;  // Skip items with missing installment_months

//         const monthsArray = installmentMonths.split(",").map(Number);
//         if (monthsArray.includes(10)) {
//             flag_status = 1;
//         } else if (Math.max(...monthsArray) >= 10) {
//             flag_status = 0;
//         }

//         const installmentNo = item.installment_no;
//         const paidInstallments = item.paid_installments;

//         if (installmentNo >= paidInstallments) {
//             item.flag_status = flag_status;
//         } else {
//             item.flag_status = 0; // Set flag_status to 0 if installment_no is less than paid_installments
//         }
//     }

//     return data;
// }
//   shouldIncludeInstallment(installmentObj) {
//     let includeObject = true;
//     const installmentMonths = installmentObj.split(",").map(Number);

//     // Check if the number 9 is present in the "installment_months"
//     if (installmentMonths.includes(9)) {
//       includeObject = false; // Stop including objects after finding 9
//     }

//     return includeObject;
//   }
//   updateFlagAndSelection = (clickedIndex) => {
//     const updatedFeeData = this.state.fee_data.map((item, index) => {
//       if (index === clickedIndex) {
//         if (item.flag_status === 0 && this.TestFunc(item)) {
//           // Set flag_status to 1
//           item.flag_status = 1;
//           // Add selected_by_user and set it to 1
//           item.selected_by_user = 1;
//         } else if (item.selected_by_user === 1) {
//           // Toggle flag_status and selected_by_user
//           item.flag_status = 0;
//           item.selected_by_user = 0;
//         }
//       } else if (index < clickedIndex && item.flag_status === 0) {
//         item.flag_status = 1;
//         item.selected_by_user = 1;
//       } else if (index > clickedIndex && item.selected_by_user === 1) {
//         // Set flag_status to 0 for items with higher index
//         item.flag_status = 0;
//       }
//       return item;
//     });

//     this.setState({ fee_data: updatedFeeData });
//   };
// TestFunc = (item) => {
//   // Your test function logic here
//   return item.paid_installments <= item.installment_no && item.flag_status == 0;
// };

// renderItem = (data) => {
//   const month_ = data.item.installment_months.split(",");

//   return (
//     <TouchableOpacity
//     onPress={() => {
//       this.updateFlagAndSelection(data.index);
//     }}
//       style={[
//         myStyle.myshadow,
//         {
//           marginTop: 12,
//           backgroundColor:
//             data.item.paid_installments >= data.item.installment_no
//               ? "#f8faff"
//               : "white",
//           // data.item.paid_status == 'PAID' ? '#F8FAFF' : 'white',
//           elevation:
//             data.item.paid_installments >= data.item.installment_no ? 1 : 4,
//           borderRadius: 20,
//           paddingVertical:20,
//           marginHorizontal: 15,
//           paddingHorizontal: data.item.isColaps ? 0 : 10,
//           paddingLeft: data.item.isColaps ? 0 : 0,
//           marginBottom: data.index == this.state.fee_data.length - 1 ? 40 : 0,
//         },
//       ]}
//     >
//       {data.item.isColaps != true ? (
//         <View
//           style={{
//             flexDirection: "row",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           {/* indicator */}
//           <View
//             style={{
//               flexDirection: "row",
//               justifyContent: "space-between",
//               alignItems: "center",
//               marginHorizontal: 10,
//             }}
//           >
//             <View
//               style={{
//                 height: 25,
//                 width: 25,
//                 borderRadius: 100,
//                 marginHorizontal: 10,
//               }}
//             >
//               {data.item.paid_installments >= data.item.installment_no ? (
//                 <View style={{ position: "absolute", elevation: 5 }}>
//                   <Image
//                     source={require("../../assets/paid.png")}
//                     style={{ height: 24, width: 24, resizeMode: "contain" }}
//                   />
//                 </View>
//               ) : (
//                 <>
//                   {data.item.flag_status == 1 ? (
//                     <View style={{ position: "absolute", elevation: 5 }}>
//                       <Image
//                         source={require("../../assets/pending.png")}
//                         style={{
//                           height: 24,
//                           width: 24,
//                           resizeMode: "contain",
//                         }}
//                       />
//                     </View>
//                   ) : (
//                     <View style={{ position: "absolute", elevation: 5 }}>
//                       <Image
//                         source={require("../../assets/circle.png")}
//                         style={{
//                           height: 24,
//                           width: 24,
//                           resizeMode: "contain",
//                         }}
//                       />
//                     </View>
//                   )}
//                 </>
//               )}
//             </View>

//             <View
//             >
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   { fontSize: 14, color: Colors.grayColor },
//                 ]}
//               >
//                 {"Installment-" + data.index}{" "}
//                 {"(" + this.getMonthName(data.item.deposit_month) + ")"}
//               </Text>

//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {
//                     fontSize: 9,
//                     color:
//                       data.item.paid_installments >= data.item.installment_no
//                         ? "green"
//                         : data.item.flag_status
//                         ? "#F2994A"
//                         : "gray",
//                   },
//                 ]}
//               >
//                 {month_.map((e) => {
//                   return this.getMonthName(e) + " ";
//                 })}
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     {
//                       fontSize: 12,
//                       color:
//                         data.item.paid_installments >=
//                         data.item.installment_no
//                           ? "green"
//                           : data.item.flag_status
//                           ? "#F2994A"
//                           : "gray",
//                     },
//                   ]}
//                 >
//                   {data.item.paid_installments >= data.item.installment_no
//                     ? " (PAID)"
//                     : " (DUE)"}
//                 </Text>
//               </Text>
//             </View>
//           </View>

//           <View style={{ flexDirection: "row" }}>
//             {/* <Text
//               style={[
//                 myStyle.textBold,
//                 {fontSize: 14, color: Colors.grayColor, marginRight: 15},
//               ]}>
//               {'₹'}
//               {900}
//             </Text> */}
//             {data.item.paid_installments >= data.item.installment_no && (
//               <TouchableOpacity
//                 style={{
//                   height: 30,
//                   width: 30,
//                   justifyContent: "center",
//                   alignItems: "center",
//                 }}
//                 onPress={() => {
//                   this.onDownload();
//                 }}
//               >
//                 <Image
//                   source={require("../../assets/invoice.png")}
//                   style={{ height: 17, width: 17, resizeMode: "contain" }}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       ) : (
//         // Collaps
//         <View
//           style={{
//             flexDirection: "row",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <View
//             style={{
//               height: 24,
//               width: 24,
//               borderRadius: 100,
//               marginHorizontal: 10,
//             }}
//           >
//             {data.item.fee_status == "DUE" ? (
//               <View style={{ position: "absolute" }}>
//                 <Image
//                   source={require("../../assets/pending.png")}
//                   style={{ height: 24, width: 24, resizeMode: "contain" }}
//                 />
//               </View>
//             ) : (
//               <View style={{ position: "absolute" }}>
//                 <Image
//                   source={require("../../assets/paid.png")}
//                   style={{ height: 24, width: 24, resizeMode: "contain" }}
//                 />
//               </View>
//             )}
//           </View>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               alignSelf: "center",
//             }}
//           >
//             <View>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   { fontSize: 14, color: Colors.grayColor },
//                 ]}
//               >
//                 {data.item.fee_month}
//               </Text>
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {
//                     fontSize: 12,
//                     color:
//                       data.item.fee_status == "DUE" ? "#F2994A" : "green",
//                   },
//                 ]}
//               >
//                 {data.item.fee_status}
//               </Text>
//             </View>
//           </View>

//           <View style={{ flex: 1, paddingTop: 20 }}>
//             {/* indicator */}
//             <View
//               style={{
//                 flexDirection: "row",
//                 justifyContent: "space-between",
//                 paddingHorizontal: 20,
//               }}
//             >
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   {
//                     fontSize: 15,
//                     color: Colors.textDarkColor,
//                     marginRight: 15,
//                   },
//                 ]}
//               >
//                 {"Rs. "}
//                 {data.item.fee_amount}
//               </Text>
//               <Image
//                 source={require("../../assets/next_button.png")}
//                 style={{ height: 20, width: 20, resizeMode: "contain" }}
//               />
//             </View>

//             <View
//               style={{
//                 flexDirection: "row",
//                 flex: 1,
//                 height: 50,
//                 marginTop: 10,
//                 borderTopWidth: 1,
//                 borderTopColor: "gray",
//                 marginLeft: 20,
//               }}
//             >
//               <TouchableOpacity
//                 onPress={() => this.captureAndShareScreenshot()}
//                 style={[
//                   { flex: 1, justifyContent: "center", alignItems: "center" },
//                 ]}
//               >
//                 <Text style={[styles.status, { color: Colors.grayColor }]}>
//                   {"Share"}
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={() => this.onDownload()}
//                 style={[
//                   {
//                     flex: 1,
//                     justifyContent: "center",
//                     alignItems: "center",
//                     borderLeftWidth: 1,
//                     borderLeftColor: "gray",
//                   },
//                 ]}
//               >
//                 <Text style={[styles.status, { color: Colors.grayColor }]}>
//                   {"Download"}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       )}
//     </TouchableOpacity>
//   );
// };
//   onBack = () => {
//     this.props.navigation.goBack();
//   };
//   onFeeStructure = () => {
//     this.props.navigation.navigate("FeeStructureScreenMemo");
//   };
//   testing = async (a) => {
//     const dummy = await Promise.all(a)
//       .then((responses) => {
//         // Sum the amounts from all responses
//         const totalAmount = responses.reduce((sum, response) => {
//           return (
//             sum +
//             response.reduce(
//               (innerSum, item) => innerSum + parseFloat(item.amount),
//               0
//             )
//           );
//         }, 0);
//         this.setState({ total_pay_amt: totalAmount });
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//       });
//     return dummy;
//   };
// calculateTotalPayableAmount(totalAmount, discountPercentage = 0) {
//   // Ensure discountPercentage is in decimal form (e.g., 10% as 0.10)
//   discountPercentage = discountPercentage / 100;

//   // Calculate the total payable amount
//   var totalPayableAmount = totalAmount - discountPercentage * totalAmount;

//   return totalPayableAmount;
// }
// listHeaderItem = (data) => {
//   const b = this.state.fee_data.filter((e) => {
//     if (e.paid_installments >= e.installment_no) {
//     } else return e.flag_status == 1;
//   });

//   const promises = b.map(async (e) => {
//     const res = await this.get_student_fee_details(e.installment_months);
//     return res;
//   });
//   Promise.all(promises).then((responses) => {
//     const total_pay_amt = responses.reduce((sum, response) => {
//       return (
//         sum +
//         response.reduce(
//           (innerSum, item) =>
//             innerSum +
//             parseFloat(
//               this.calculateTotalPayableAmount(item.amount, item.exemption)
//             ),
//           0
//         )
//       );
//     }, 0);
//     this.props.settotalpayamount(total_pay_amt);
//   });

//   return (
//     <>
//       {this.getMonthName(b[0]?.installment_months?.split(",")[0]) && (
//         <View>
//           {this.props.total_pay_amt != 0 ? (
//           <View
//             style={[
//               myStyle.myshadow,
//               {
//                 marginHorizontal: 16,
//                 backgroundColor: Colors.whiteText,
//                 elevation: 3,
//                 borderRadius: 20,
//                 marginTop: 11,
//                 paddingVertical: 4,
//               },
//             ]}
//           >
//             <View
//               style={{
//                 flexDirection: "row",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 padding: 11,
//                 marginLeft: 10,
//               }}
//             >
//               <View>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     { color: Colors.textColor, fontSize: 15 },
//                   ]}
//                 >
//                   {"Fee Due"}
//                   {" - "}
//                   {new Date().getFullYear()}
//                 </Text>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     { color: Colors.grayColor, fontSize: 12 },
//                   ]}
//                 >
//                   {this.getMonthName(b[0]?.installment_months?.split(",")[0])}
//                   {"-"}
//                   {this.getMonthName(
//                     b[b?.length - 1]?.installment_months?.split(",")[
//                       b[b?.length - 1]?.installment_months?.split(",")
//                         ?.length - 1
//                     ]
//                   )}
//                 </Text>
//               </View>

//               <TouchableOpacity
//                 style={[
//                   myStyle.myshadow,
//                   {
//                     backgroundColor: "#000D83",
//                     paddingHorizontal: 26,
//                     paddingVertical: 10,
//                     borderRadius: 10,
//                     elevation: 2,
//                   },
//                 ]}
//                 onPress={() => this.onPay(b)}
//               >
//                 <Text
//                   style={[
//                     myStyle.textNormal,
//                     { color: "white", fontSize: 14 },
//                   ]}
//                 >
//                   {"PAY"}{" "}
//                 </Text>
//               </TouchableOpacity>
//             </View>

//             <View
//               style={{
//                 flexDirection: "row",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 paddingHorizontal: 16,
//                 paddingBottom: 9,
//                 paddingTop: 5,
//                 borderTopWidth: 1,
//                 borderTopColor: "lightgray",
//               }}
//             >
//               <View style={{ flexDirection: "row", marginTop: 5 }}>
//                 <Image
//                   source={require("../../assets/pending.png")}
//                   style={{
//                     height: 18,
//                     width: 18,
//                     resizeMode: "contain",
//                     marginRight: 5,
//                   }}
//                 />
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     { color: Colors.grayColor, fontSize: 13 },
//                   ]}
//                 >
//                   {"Pending"}{" "}
//                 </Text>
//               </View>
//               <TouchableOpacity style={{ marginTop: 5 }}>
//                 <Text
//                   style={[
//                     myStyle.textBold,
//                     { color: Colors.textColor, fontSize: 14 },
//                   ]}
//                 >
//                   {"₹"}
//                   {this.props.total_pay_amt }
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//            ) : (
//             <></>
//           )}
//         </View>
//       )}
//     </>
//   );
// };
//   listFooterItem = (data) => {
//     return (
//       <TouchableOpacity
//         onPress={() => this.onInvoiceHeader()}
//         style={{
//           marginHorizontal: 25,
//           backgroundColor: "white",
//           elevation: 3,
//           borderRadius: 20,
//           marginTop: 12,
//         }}
//       >
//         <View
//           style={{
//             flexDirection: "row",
//             justifyContent: "space-between",
//             alignItems: "center",
//             paddingHorizontal: 20,
//             paddingVertical: 10,
//           }}
//         >
//           <View style={{ flexDirection: "row", alignItems: "center" }}>
//             <View
//               style={{
//                 paddingHorizontal: 10,
//                 paddingVertical: 15,
//                 marginRight: 15,
//                 borderWidth: 1,
//                 borderColor: "#219653",
//                 borderRadius: 20,
//               }}
//             >
//               <Text
//                 style={[
//                   myStyle.textBold,
//                   { color: "#219653", fontSize: 12, textAlign: "center" },
//                 ]}
//               >
//                 {this.props.feeDetailList &&
//                 this.props.feeDetailList.length !== 0 &&
//                 this.props.feeDetailList.invoice.length !== 0
//                   ? this.props.feeDetailList.invoice[0].invoice_status
//                   : ""}
//               </Text>
//             </View>

//             <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
//               {this.props.feeDetailList &&
//               this.props.feeDetailList.length !== 0 &&
//               this.props.feeDetailList.invoice.length !== 0
//                 ? this.props.feeDetailList.invoice[0].invoice_number
//                 : ""}
//             </Text>
//             <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
//               {this.props.feeDetailList &&
//               this.props.feeDetailList.length !== 0 &&
//               this.props.feeDetailList.invoice.length !== 0
//                 ? this.props.feeDetailList.invoice[0].invoice_date
//                 : ""}
//             </Text>
//           </View>

//           <View style={{ flexDirection: "row", alignItems: "center" }}>
//             <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
//               {"₹"}
//               {this.props.feeDetailList && this.props.feeDetailList.length != 0
//                 ? this.props.feeDetailList.invoice[0].invoice_amount
//                 : ""}{" "}
//             </Text>
//             <Image
//               source={require("../../assets/next_button.png")}
//               style={{ height: 20, width: 20, resizeMode: "contain" }}
//             />
//           </View>
//         </View>

//         <View
//           style={{
//             flexDirection: "row",
//             justifyContent: "space-between",
//             alignItems: "center",
//             paddingHorizontal: 20,
//             borderTopWidth: 1,
//             borderTopColor: "lightgray",
//           }}
//         >
//           <TouchableOpacity
//             onPress={() => this.captureAndShareScreenshot()}
//             style={{ flex: 1, alignItems: "center", paddingVertical: 8 }}
//           >
//             <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
//               {"Share"}{" "}
//             </Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={this.onView}
//             style={{
//               flex: 1,
//               borderLeftWidth: 1,
//               borderColor: "lightgray",
//               alignItems: "center",
//               paddingVertical: 8,
//             }}
//           >
//             <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
//               {"View"}{" "}
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </TouchableOpacity>
//     );
//   };
//   async get_student_fee_profile() {
//     let headersList = {
//       Accept: "*/*",
//       "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//       "Content-Type": "application/json",
//     };
// this.setState({loader:true})

//     let bodyContent = JSON.stringify({
//       reg_no:this.props.students_details?.student_details[0]?.reg_no,
//       session_data: {
//         db_name: this.props.students_details?.db_name.split(".")[0],
//         session_year: this.props.students_details?.session_resp[0]?.session_year,
//       },
//     });

//     let response = await fetch(
//       Constants.API_NODE_URL + "get-student-fee-profile",
//       {
//         method: "POST",
//         body: bodyContent,
//         headers: headersList,
//       }
//     ).finally(()=>{
//       this.setState({loader:false})
//     })

//     let data = await response.json();
//     // console.warn(data);
//     this.setState({ fee_data: this.processData(data) });
//     if (data[0].fine_data)
//       this.setState({
//         late_fee: this.late_fine_func(data, data[0].fine_data.split("~")),
//       });
//     // let data = [
//     //   {
//     //     class_id: 2,
//     //     class_name: "12th",
//     //     deposit_month: "1",
//     //     due_status: 0,
//     //     exempted: false,
//     //     father_name: "fgth",
//     //     fee_balance: 0,
//     //     fine_data: null,
//     //     flag_status: 1,
//     //     installment_months: "1,2,3",
//     //     installment_no: 1,
//     //     last_paid: null,
//     //     last_paid_amt: 0,
//     //     last_receipt_no: 0,
//     //     max_installments: 4,
//     //     name: "fgjhfg",
//     //     next_due_month: "1",
//     //     p_id: 5,
//     //     paid_installments: 1,
//     //     paid_subject: false,
//     //     profile_pic: "fgjhfg69579194.png",
//     //     reg_no: 5,
//     //     student_type: 1,
//     //     transport_opt: false,
//     //   },
//     //   {
//     //     class_id: 2,
//     //     class_name: "12th",
//     //     deposit_month: "4",
//     //     due_status: 0,
//     //     exempted: false,
//     //     father_name: "fgth",
//     //     fee_balance: 0,
//     //     fine_data: null,
//     //     flag_status: 1,
//     //     installment_months: "4,5",
//     //     installment_no: 2,
//     //     last_paid: null,
//     //     last_paid_amt: 0,
//     //     last_receipt_no: 0,
//     //     max_installments: 4,
//     //     name: "fgjhfg",
//     //     next_due_month: "1",
//     //     p_id: 5,
//     //     paid_installments: 2,
//     //     paid_subject: false,
//     //     profile_pic: "fgjhfg69579194.png",
//     //     reg_no: 5,
//     //     student_type: 1,
//     //     transport_opt: false,
//     //   },
//     //   {
//     //     class_id: 2,
//     //     class_name: "12th",
//     //     deposit_month: "7",
//     //     due_status: 0,
//     //     exempted: false,
//     //     father_name: "fgth",
//     //     fee_balance: 0,
//     //     fine_data: null,
//     //     flag_status: 1,
//     //     installment_months: "6,7,8,9",
//     //     installment_no: 3,
//     //     last_paid: null,
//     //     last_paid_amt: 0,
//     //     last_receipt_no: 0,
//     //     max_installments: 4,
//     //     name: "fgjhfg",
//     //     next_due_month: "1",
//     //     p_id: 5,
//     //     paid_installments: 0,
//     //     paid_subject: false,
//     //     profile_pic: "fgjhfg69579194.png",
//     //     reg_no: 5,
//     //     student_type: 1,
//     //     transport_opt: false,
//     //   },
//     //   {
//     //     class_id: 2,
//     //     class_name: "12th",
//     //     deposit_month: "10",
//     //     due_status: 0,
//     //     exempted: false,
//     //     father_name: "fgth",
//     //     fee_balance: 0,
//     //     fine_data: null,
//     //     flag_status: 1,
//     //     installment_months: "10,11,12",
//     //     installment_no: 4,
//     //     last_paid: null,
//     //     last_paid_amt: 0,
//     //     last_receipt_no: 0,
//     //     max_installments: 4,
//     //     name: "fgjhfg",
//     //     next_due_month: "1",
//     //     p_id: 5,
//     //     paid_installments: 0,
//     //     paid_subject: false,
//     //     profile_pic: "fgjhfg69579194.png",
//     //     reg_no: 5,
//     //     student_type: 1,
//     //     transport_opt: false,
//     //   },
//     // ];
//     // this.setState({ fee_data: this.processTestData(data) });
//   }
//   async get_student_fee_details(e) {
//     let bodyContent = JSON.stringify({
//       reg_no:this.props.students_details?.student_details[0]?.reg_no,
//       months: e.split(","),
//       class_id:
//         this.props.students_details?.student_details[0]?.promotion_table
//           ?.m_class?.id,
//       transport_opt: false,
//       paid_subject: false,
//       s_type: 1,
//       promotion_id:
//         this.props.students_details?.student_details[0]?.promotion_table?.id,
//       session_data: {
//         db_name: this.props.students_details?.db_name.split(".")[0],
//         session_year: "2023-24",
//       },
//     });
//     let headersList = {
//       Accept: "*/*",
//       "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//       "Content-Type": "application/json",
//     };
//     const result = fetch(Constants.API_NODE_URL + "get-student-fee-details", {
//       method: "POST",
//       body: bodyContent,
//       headers: headersList,
//     })
//       .then(async (res) => {
//         const data = await res.json();
//         return data;
//       })
//       .catch((err) => {
//         debugLog(err);
//       }).finally(()=>{
//         this.setState({loader:false})
//       })
//     return await result;
//   }
//   getMonthName(monthNumber) {
//     const date = new Date();
//     date.setMonth(monthNumber - 1);
//     return date.toLocaleString("en-US", { month: "short" }).toLocaleUpperCase();
//   }
//   showHeader() {
//     const result = this.state.fee_data.every(
//       (item) => item.paid_installments >= item.max_installments
//     );
//     return result;
//   }
// late_fine_func(data, fine_data) {
//   const next_installment_month = data[0].next_due_month;
//   const current_year_deposit_date = new Date(
//     new Date().getFullYear(),
//     next_installment_month - 1,
//     fine_data[1]
//   ).setHours(0, 0, 0, 0);
//   const next_year_deposit_date = new Date(
//     new Date().getFullYear(),
//     next_installment_month - 1,
//     fine_data[1]
//   ).setFullYear(new Date().getFullYear() + 1);
//   const max_deposit_date =
//     next_installment_month < data[0].deposit_month
//       ? next_year_deposit_date
//       : current_year_deposit_date;
//   const today = new Date().setHours(0, 0, 0, 0);
//   const difference = today - max_deposit_date;
//   const day_milliseconds = 86400000;
//   const day_difference = difference / day_milliseconds;
//   const total_late_fine = Math.abs(day_difference * fine_data[0]);
//   const fine_amount =
//     fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
//       ? total_late_fine
//       : parseInt(fine_data[2]);
//   late_fine_object = {
//     amount: fine_amount,
//     exemption: 0,
//     fee_head: -2,
//     fee_head_name: "Fine - Late Fee",
//     fee_type: 2,
//   };
//   return late_fine_object;
// }
//   render() {
//     return (
//       <View
//         style={{
//           backgroundColor: Colors.backgroundColor,
//           flex: 1,
//           marginTop: "0%",
//         }}
//       >
// <FeeScreenHeader
//   onBack={() => this.onBack()}
//   student_profile={{
//     uri:
//       Constants.STUDENT_IMAGE_URL +
//       this.props.students_details?.student_details[0]?.profile_pic,
//   }}
//   student_name={this.props.students_details?.student_details[0]?.name}
//   school_name={this.props.students_details?.school_details[0]?.name}
//   school_address={
//     this.props.students_details?.school_details[0]?.address.length > 30
//       ? this.props.students_details?.school_details[0]?.address.slice(
//           0,
//           30
//         ) + "..."
//       : this.props.students_details?.school_details[0]?.address
//   }
//   onFeeStructure={() => this.onFeeStructure()}
// />

//         <FlatList
//           contentContainerStyle={{ paddingBottom: 80 }}
//           data={this.state.fee_data}
//           renderItem={this.renderItem}
//           ListHeaderComponent={this.listHeaderItem}
//           keyExtractor={(item, index) => "key" + index}
//           showsVerticalScrollIndicator={false}
//         />

//         {/* {this.state.loader ? <Loader /> : null} */}
//       </View>
//     );
//   }
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.backgroundColor,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   header: {
//     height: 80,
//     padding: 10,
//     paddingHorizontal: 20,
//     backgroundColor: Colors.backgroundColor,
//     elevation: 3,
//     justifyContent: "space-between",
//     flexDirection: "row",
//     alignItems: "center",
//     borderBottomRightRadius: 20,
//     borderBottomLeftRadius: 20,
//   },

//   indicatorContainer: {
//     flex: 1,
//     padding: 20,
//   },
//   downloadBtn: {
//     backgroundColor: "#EEEEEE",
//     alignItems: "center",
//     justifyContent: "center",
//     alignSelf: "baseline",
//   },
//   labelContainer: {
//     marginTop: 5,
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//     marginHorizontal: 20,
//     backgroundColor: "white",
//     elevation: 0.5,
//     borderRadius: 20,
//     alignSelf: "center",
//     // left:-20
//   },
//   labelText: {
//     fontSize: 20,
//     color: Colors.headerText,
//     fontWeight: "bold",
//   },
//   status: {
//     fontSize: 15,
//     color: Colors.grayColor,
//   },
//   nextBtn: {
//     alignSelf: "flex-end",
//     marginBottom: 50,
//   },
//   text: {
//     color: "red",
//     fontSize: 18,
//   },
// });

// const mapStateToProps = (state) => {
//   const common = state.indexReducer;
//   const Jaswant = state.indexReducerJaswant;
//   const akshita = state.indexReducerAkshita;
//   return {
//     feeDetailList: akshita.feeDetailList,
//     students_details: common.students_details,
//     isLoading: common.isLoading,
//     total_pay_amt: akshita.total_pay_amt,
//   };
// };

// const mapDispatchToProps = (dispatch) => {
//   return bindActionCreators(
//     {
//       setFeeDetailList: (list) => setFeeDetailList(list),
//       hitFeeStatusApi: (param) => hitFeeStatusApi(param),
//       setInvoiceDetails: (list) => setInvoiceDetails(list),
//       hitInvoiceApi: (param) => hitInvoiceApi(param),
//       settotalpayamount: (amt) => settotalpayamount(amt),
//       // for invoice
//       hitGetFeeReceiptApi: (param) => hitGetFeeReceiptApi(param),
//       setFeeReceiptDetailList: (list) => setFeeReceiptDetailList(list),
//     },
//     dispatch
//   );
// };

// export const FeeScreen1Memo = connect(
//   mapStateToProps,
//   mapDispatchToProps
// )(React.memo(FeeScreen1));

import React, { Component } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import Colors from "../common/Colors";
import Constants, {
  Student_image,
  debugLog,
  getCurrentSession,
} from "../common/Constants";
import { myStyle } from "../common/myStyle";
import FeeScreenHeader from "../components/FeeScreenHeader";
import {
  setFeeDetailList,
  setFeeReceiptDetailList,
  setInvoiceDetails,
  settotalpayamount,
} from "../redux_store/actions/indexActionAkshita";
import {
  hitFeeStatusApi,
  hitGetFeeReceiptApi,
  hitInvoiceApi,
} from "../redux_store/actions/indexActionApi";
import Share from "react-native-share";
import { Loader } from "../components/Loader";
import { setPrefs } from "../common/Prefs";

class FeeScreen1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fee_data: [],
      currentPosition: 0,
      amt: [],
      totalAmount: 0,
      loader: false,
      fee_balance: "",
    };
  }
  TestFunc = (item) => {
    // Your test function logic here
    return (
      item.paid_installments <= item.installment_no && item.flag_status == 0
    );
  };
  // if (index === clickedIndex) {
  //   if (item.flag_status == 0 && this.TestFunc(item)) {
  //     // Set flag_status to 1
  //     item.flag_status = 1;
  //     // Add selected_by_user and set it to 1
  //     item.selected_by_user = 1;
  //   } else if (item.selected_by_user === 1) {
  //     // Toggle flag_status and selected_by_user
  //     item.flag_status = 0;
  //     item.selected_by_user = 0;
  //   }
  // } else if (index < clickedIndex && item.flag_status === 0) {
  //   item.flag_status = 1;
  //   item.selected_by_user = 1;
  // } else if (index > clickedIndex && item.selected_by_user === 1) {
  //   // Set flag_status to 0 for items with higher index
  //   item.flag_status = 0;
  // }
  // updateFlagAndSelection = (clickedIndex) => {
  //   const updatedFeeData = this.state.fee_data.map((item, index) => {

  //     if (index == clickedIndex) {
  //       if (item.flag_status == 1) {
  //         item.flag_status = 0
  //       } else {
  //         item.flag_status = 1
  //       }
  //     }
  //     return item;
  //   });

  //   this.setState({ fee_data: updatedFeeData });
  // };

  updateFlagAndSelection = (clickedIndex) => {

    let flagToSet = 1;

    const updatedFeeData = this.state.fee_data.map((item, index) => {
      if (index === clickedIndex) {
        flagToSet = item.flag_status === 1 ? 0 : 1;
        item.flag_status = flagToSet;
      } else if (index < clickedIndex && item.flag_status === 0) {
        item.flag_status = 1;
      } else if (index > clickedIndex && item.flag_status === 1) {
        item.flag_status = 0;
      }
      return item;
    });

    this.setState({ fee_data: updatedFeeData });

  };


  // api for fee status
  componentDidMount() {
    this.get_student_fee_profile();


  }
  late_fine_func(data, fine_data) {
    const next_installment_month = data[0].next_due_month;
    const current_year_deposit_date = new Date(
      new Date().getFullYear(),
      next_installment_month - 1,
      fine_data[1]
    ).setHours(0, 0, 0, 0);
    const next_year_deposit_date = new Date(
      new Date().getFullYear(),
      next_installment_month - 1,
      fine_data[1]
    ).setFullYear(new Date().getFullYear() + 1);
    const max_deposit_date =
      next_installment_month < data[0].deposit_month
        ? next_year_deposit_date
        : current_year_deposit_date;
    const today = new Date().setHours(0, 0, 0, 0);
    const difference = today - max_deposit_date;
    const day_milliseconds = 86400000;
    const day_difference = difference / day_milliseconds;
    const total_late_fine = Math.abs(day_difference * fine_data[0]);
    const fine_amount =
      fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
        ? total_late_fine
        : parseInt(fine_data[2]);
    late_fine_object = {
      amount: fine_amount,
      exemption: 0,
      fee_head: -2,
      fee_head_name: "Fine - Late Fee",
      fee_type: 2,
    };
    return late_fine_object;
  }
  // api for download

  // update list for colaps view boolean
  _onPress = (position) => {
    this.setState({ index: position });
    let newdata = [];
    this.state.fee_data.map((item, index) => {
      if (position == index) {
        newdata.push({
          fee_month: item.fee_month,
          fee_amount: item.fee_amount,
          // dateTime: item.dateTime,
          isColaps: !item.isColaps,
          paid_status: item.paid_status,
        });
      } else {
        newdata.push({
          fee_month: item.fee_month,
          fee_amount: item.fee_amount,
          // dateTime: item.dateTime,
          isColaps: item.isColaps,
          paid_status: item.paid_status,
        });
      }
    });
    this.setState({ fee_data: newdata });
  };

  // for go back
  onBack = () => {
    props.navigation.goBack();
  };

  // for changing position
  nextStep = () => {
    this.setState({ currentPosition: this.state.currentPosition + 1 });
  };

  onPay = (a) => {
    this.props.navigation.navigate("PaymentScreen", {
      fee_month: a,
      fee_data: this.state.fee_data,
      late_fine_data: this.state.late_fee,
      fee_balance: this.state.fee_balance,
    });
  };


  filterInstallments(data) {
    const current_month = new Date().getMonth() + 1;
    let flag_status = 1; // Initialize flag_status

    for (const item of data) {
      const installmentMonths = item.installment_months;
      if (!installmentMonths) continue; // Skip items with missing installment_months

      const monthsArray = installmentMonths.split(",").map(Number);
      if (monthsArray.includes(current_month)) {
        flag_status = 1;
      } else if (Math.max(...monthsArray) >= current_month) {
        flag_status = 0;
      }

      const installmentNo = item.installment_no;
      const paidInstallments = item.paid_installments;

      if (installmentNo >= paidInstallments) {
        item.flag_status = flag_status;
      } else {
        item.flag_status = 0; // Set flag_status to 0 if installment_no is less than paid_installments
      }
    }

    return data;
  }
  // fee details content
  shouldIncludeInstallment(installmentObj) {
    let includeObject = true;
    const installmentMonths = installmentObj.split(",").map(Number);

    // Check if the number 9 is present in the "installment_months"
    if (installmentMonths.includes(9)) {
      includeObject = false; // Stop including objects after finding 9
    }

    return includeObject;
  }

  renderItem = (data) => {
    const month_ = data.item.installment_months.split(",");

    return (
      <TouchableOpacity
        onPress={() => {
          this.props.settotalpayamount(0);
          this.updateFlagAndSelection(data.index);
          // this.props.navigation.navigate("FeeReciept",data:this.state.fee_data);

          if ( data.item.paid_installments >= data.item.installment_no) {
            this.props.navigation.navigate("FeeReciept", {
              data: this.state.fee_data,
              schoolName: this.props.students_details?.school_details[0]?.name,
              schoolAddress: this.props.students_details?.school_details[0]?.address
            });
          }

          // this.props.navigation.navigate("FeeReciept", {
          //   data: this.state.fee_data,
          //   schoolName: this.props.students_details?.school_details[0]?.name,
          //   schoolAddress: this.props.students_details?.school_details[0]?.address
          // });
        }}
        style={[
          myStyle.myshadow,
          {
            marginTop: 12,
            backgroundColor:
              data.item.paid_installments >= data.item.installment_no
                ? "#f8faff"
                : "white",
            // data.item.paid_status == 'PAID' ? '#F8FAFF' : 'white',
            elevation:
            data.item.paid_installments >= data.item.installment_no ? 1 : 2,
            borderRadius: 20,
            paddingVertical: 20,
            marginHorizontal: 15,
            paddingHorizontal: data.item.isColaps ? 0 : 10,
            paddingLeft: data.item.isColaps ? 0 : 0,
            marginBottom: data.index == this.state.fee_data.length - 1 ? 40 : 0,
          },
        ]}
      >
      {console.log('data.item.paid_installments==>',data.item.paid_installments)}
        {data.item.isColaps != true ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* indicator */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginHorizontal: 10,
              }}
            >
              <View
                style={{
                  height: 25,
                  width: 25,
                  borderRadius: 100,
                  marginHorizontal: 10,
                }}
              >
                {data.item.paid_installments >= data.item.installment_no ? (
                  <View style={{ position: "absolute", elevation: 5 }}>
                    <Image
                      source={require("../../assets/paid.png")}
                      style={{ height: 24, width: 24, resizeMode: "contain" }}
                    />
                  </View>
                ) : (
                  <>
                    {data.item.flag_status == 1 ? (
                      <View style={{ position: "absolute", elevation: 5 }}>
                        <Image
                          source={require("../../assets/pending.png")}
                          style={{
                            height: 24,
                            width: 24,
                            resizeMode: "contain",
                          }}
                        />
                      </View>
                    ) :
                      (
                        <View style={{ position: "absolute", elevation: 5 }}>
                          <Image
                            source={require("../../assets/circle.png")}
                            style={{
                              height: 24,
                              width: 24,
                              resizeMode: "contain",
                            }}
                          />
                        </View>
                      )
                    }
                  </>
                )}
              </View>

              <View>
                <Text
                  style={[
                    myStyle.textBold,
                    { fontSize: 14, color: Colors.grayColor },
                  ]}
                >
                  {"Installment-" + parseInt(data.index + 1)}{" "}
                  {"(" + this.getMonthName(data.item.deposit_month) + ")"}
                </Text>

                <Text
                  style={[
                    myStyle.textBold,
                    {
                      fontSize: 9,
                      color:
                        data.item.paid_installments >= data.item.installment_no
                          ? "green"
                          : data.item.flag_status
                            ? "#F2994A"
                            : "gray",
                    },
                  ]}
                >
                  {month_.map((e) => {
                    return this.getMonthName(e) + " ";
                  })}
                  <Text
                    style={[
                      myStyle.textBold,
                      {
                        fontSize: 12,
                        color:
                          data.item.paid_installments >=
                            data.item.installment_no
                            ? "green"
                            : data.item.flag_status
                              ? "#F2994A"
                              : "gray",
                      },
                    ]}
                  >
                    {data.item.paid_installments >= data.item.installment_no
                      ? " (PAID)"
                      : " (DUE)"}
                  </Text>
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row" }}>
              {data.item.paid_installments >= data.item.installment_no && (
                <TouchableOpacity
                  style={{
                    height: 30,
                    width: 30,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onPress={() => {
                    // this.onDownload();
                    this.props.navigation.navigate("FeeReciept");
                  }}
                >
                  <Image
                    source={require("../../assets/invoice.png")}
                    style={{ height: 17, width: 17, resizeMode: "contain" }}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
         
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{
                height: 24,
                width: 24,
                borderRadius: 100,
                marginHorizontal: 10,
              }}
            >
              {data.item.fee_status == "DUE" ? (
                <View style={{ position: "absolute" }}>
                  <Image
                    source={require("../../assets/pending.png")}
                    style={{ height: 24, width: 24, resizeMode: "contain" }}
                  />
                </View>
              ) : (
                <View style={{ position: "absolute" }}>
                  <Image
                    source={require("../../assets/paid.png")}
                    style={{ height: 24, width: 24, resizeMode: "contain" }}
                  />
                </View>
              )}
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                alignSelf: "center",
              }}
            >
              <View>
                <Text
                  style={[
                    myStyle.textBold,
                    { fontSize: 14, color: Colors.grayColor },
                  ]}
                >
                  {data.item.fee_month}
                </Text>
                <Text
                  style={[
                    myStyle.textBold,
                    {
                      fontSize: 12,
                      color:
                        data.item.fee_status == "DUE" ? "#F2994A" : "green",
                    },
                  ]}
                >
                  {data.item.fee_status}
                </Text>
              </View>
            </View>

            <View style={{ flex: 1, paddingTop: 20 }}>
              {/* indicator */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingHorizontal: 20,
                }}
              >
                <Text
                  style={[
                    myStyle.textBold,
                    {
                      fontSize: 15,
                      color: Colors.textDarkColor,
                      marginRight: 15,
                    },
                  ]}
                >
                  {"Rs. "}
                  {data.item.fee_amount}
                </Text>
                <Image
                  source={require("../../assets/next_button.png")}
                  style={{ height: 20, width: 20, resizeMode: "contain" }}
                />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  flex: 1,
                  height: 50,
                  marginTop: 10,
                  borderTopWidth: 1,
                  borderTopColor: "gray",
                  marginLeft: 20,
                }}
              >
                <TouchableOpacity
                  onPress={() => this.captureAndShareScreenshot()}
                  style={[
                    { flex: 1, justifyContent: "center", alignItems: "center" },
                  ]}
                >
                  <Text style={[styles.status, { color: Colors.grayColor }]}>
                    {"Share"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  // onPress={() => this.onDownload()}
                  style={[
                    {
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                      borderLeftWidth: 1,
                      borderLeftColor: "gray",
                    },
                  ]}
                >
                  <Text style={[styles.status, { color: Colors.grayColor }]}>
                    {"Download"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };
  onBack = () => {
    this.props.navigation.goBack();
  };

  onFeeStructure = () => {
    this.props.navigation.navigate("FeeStructureScreenMemo");
  };

  calculateTotalPayableAmount(totalAmount, discountPercentage = 0) {
    // Ensure discountPercentage is in decimal form (e.g., 10% as 0.10)
    discountPercentage = discountPercentage / 100;

    // Calculate the total payable amount
    var totalPayableAmount = totalAmount - discountPercentage * totalAmount;

    return totalPayableAmount;
  }
  listHeaderItem = (data) => {
    const b = this.state.fee_data.filter((e) => {
      if (e.paid_installments >= e.installment_no) {
      } else return e.flag_status == 1;
    });

    
    if (this.props.total_pay_amt == 0) {
      const promises = b.map(async (e) => {
        const res = await this.get_student_fee_details(
          e.installment_months,
          e.transport_opt,
          e?.student_type_2
        );
        return res;
      }
    
    );

    console.log('promise', promises);

     
      
      Promise.all(promises).then((responses) => {
        const total_pay_amt = responses.reduce((sum, response) => {
          return (
            sum +
            response.reduce(
              (innerSum, item) =>
                innerSum +
                parseFloat(
                  this.calculateTotalPayableAmount(item.amount, item.exemption)
                ),
              0
            )
          );
        }, 0);
        this.props.settotalpayamount(total_pay_amt);
      });
    }
    const check = this.state.fee_data.every(
      (item) => item.paid_installments >= item.installment_no
    );
    const startMonthIndex = b[0]?.installment_months?.split(",")[0];
    const endMonthIndex = b[b?.length - 1]?.installment_months?.split(",")[
      b[b?.length - 1]?.installment_months?.split(",")?.length - 1
    ];

    const isStartMonthValid = startMonthIndex >= 1 && startMonthIndex <= 12;
    const isEndMonthValid = endMonthIndex >= 1 && endMonthIndex <= 12;
    if (check != 1)
      return (
        <>
          {/* {this.getMonthName(b[0]?.installment_months?.split(",")[0]) && ( */}
          <View>
            {/* {this.props.total_pay_amt != 0 ? ( */}
            <View
              style={[
                myStyle.myshadow,
                {
                  marginHorizontal: 16,
                  backgroundColor: Colors.whiteText,
                  elevation: 1,
                  borderRadius: 20,
                  marginTop: 11,
                  paddingVertical: 4,
                },
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 11,
                  marginLeft: 10,
                }}
              >
                <View>
                  <Text
                    style={[
                      myStyle.textBold,
                      { color: Colors.textColor, fontSize: 15 },
                    ]}
                  >
                    {"Fee Due"}
                    {" - "}
                    {new Date().getFullYear()}
                  </Text>
                  <Text
                    style={[
                      myStyle.textBold,
                      { color: Colors.grayColor, fontSize: 12 },
                    ]}
                  >
                    {/* {this.getMonthName(b[0]?.installment_months?.split(",")[0])}
                    {"-"}
                    {this.getMonthName(
                      b[b?.length - 1]?.installment_months?.split(",")[
                      b[b?.length - 1]?.installment_months?.split(",")
                        ?.length - 1
                      ]
                    )} */}
                    {isStartMonthValid && isEndMonthValid && (
                      <>
                        {this.getMonthName(startMonthIndex)} - {this.getMonthName(endMonthIndex)}
                      </>
                    )}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    myStyle.myshadow,
                    {
                      backgroundColor: "#000D83",
                      paddingHorizontal: 26,
                      paddingVertical: 10,
                      borderRadius: 10,
                      elevation: 2,
                    },
                  ]}
                  disabled={this.props.total_pay_amt == 0 ? true : false}
                  onPress={() => this.onPay(b)}
                >
                  <Text
                    style={[
                      myStyle.textNormal,
                      { color: "white", fontSize: 14 },
                    ]}
                  >
                    {"PAY"}{" "}
                  </Text>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 16,
                  paddingBottom: 9,
                  paddingTop: 5,
                  borderTopWidth: 1,
                  borderTopColor: "lightgray",
                }}
              >
                <View style={{ flexDirection: "row", marginTop: 5 }}>
                  <Image
                    source={require("../../assets/pending.png")}
                    style={{
                      height: 18,
                      width: 18,
                      resizeMode: "contain",
                      marginRight: 5,
                    }}
                  />
                  <Text
                    style={[
                      myStyle.textBold,
                      { color: Colors.grayColor, fontSize: 13 },
                    ]}
                  >
                    {"Pending"}{" "}
                  </Text>
                </View>
                <TouchableOpacity style={{ marginTop: 5 }}>
                  <Text
                    style={[
                      myStyle.textBold,
                      { color: Colors.textColor, fontSize: 14 },
                    ]}
                  >
                    {"₹"}
                    {this.state.late_fee != undefined &&
                      this.state.fee_balance != ""
                      ? parseInt(
                        this.props.total_pay_amt +
                        this.state.late_fee?.amount +
                        this.state.fee_balance
                      )
                      : this.state.late_fee == undefined &&
                        this.state.fee_balance != ""
                        ? parseInt(
                          this.props.total_pay_amt + this.state.fee_balance
                        )
                        : this.state.late_fee != undefined &&
                          this.state.fee_balance == ""
                          ? parseInt(
                            this.props.total_pay_amt + this.state.late_fee?.amount
                          )
                          : this.props.total_pay_amt}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* ) : ( */}
            {/* <></> */}
            {/* )} */}
          </View>
          {/* )} */}
        </>
      );
  };
  // invoice details
  listFooterItem = (data) => {
    return (
      <TouchableOpacity
        onPress={() => this.onInvoiceHeader()}
        style={{
          marginHorizontal: 25,
          backgroundColor: "white",
          elevation: 3,
          borderRadius: 20,
          marginTop: 12,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 10,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 15,
                marginRight: 15,
                borderWidth: 1,
                borderColor: "#219653",
                borderRadius: 20,
              }}
            >
              <Text
                style={[
                  myStyle.textBold,
                  { color: "#219653", fontSize: 12, textAlign: "center" },
                ]}
              >
                {this.props.feeDetailList &&
                  this.props.feeDetailList.length !== 0 &&
                  this.props.feeDetailList.invoice.length !== 0
                  ? this.props.feeDetailList.invoice[0].invoice_status
                  : ""}
              </Text>
            </View>

            <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
              {this.props.feeDetailList &&
                this.props.feeDetailList.length !== 0 &&
                this.props.feeDetailList.invoice.length !== 0
                ? this.props.feeDetailList.invoice[0].invoice_number
                : ""}
            </Text>
            <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
              {this.props.feeDetailList &&
                this.props.feeDetailList.length !== 0 &&
                this.props.feeDetailList.invoice.length !== 0
                ? this.props.feeDetailList.invoice[0].invoice_date
                : ""}
            </Text>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
              {"₹"}
              {this.props.feeDetailList && this.props.feeDetailList.length != 0
                ? this.props.feeDetailList.invoice[0].invoice_amount
                : ""}{" "}
            </Text>
            <Image
              source={require("../../assets/next_button.png")}
              style={{ height: 20, width: 20, resizeMode: "contain" }}
            />
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 20,
            borderTopWidth: 1,
            borderTopColor: "lightgray",
          }}
        >
          <TouchableOpacity
            onPress={() => this.captureAndShareScreenshot()}
            style={{ flex: 1, alignItems: "center", paddingVertical: 8 }}
          >
            <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
              {"Share"}{" "}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={this.onView}
            style={{
              flex: 1,
              borderLeftWidth: 1,
              borderColor: "lightgray",
              alignItems: "center",
              paddingVertical: 8,
            }}
          >
            <Text style={[myStyle.textNormal, { fontSize: 14 }]}>
              {"View"}{" "}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  async get_student_fee_profile() {
    this.setState({ loader: true });
    try {
      let headersList = {
        Accept: "*/*",
        "User-Agent": "Thunder Client (https://www.thunderclient.com)",
        "Content-Type": "application/json",
      };
      let bodyContent = JSON.stringify({
        reg_no: this.props.students_details?.student_details[0]?.id,
        session_data: {
          db_name: this.props.students_details?.db_name.split(".")[0],
          session_year:
            this.props.students_details?.session_resp[0]?.session_year,
        },
      });

      let response = await fetch(
        Constants.API_NODE_URL + "get-student-fee-profile",
        {
          method: "POST",
          body: bodyContent,
          headers: headersList,
        }
      );
      const data = await response.json();
      // this.setState({ fee_data: this.filterInstallments(data) });
      this.setState({ fee_data: data });

      this.setState({ loader: false });
      if (data[0]?.fine_data && data[0].paid_installments == 0)
        this.setState({
          late_fee: this.late_fine_func(data, data[0].fine_data.split("~")),
        });
      if (data[0]?.fee_balance) {
        this.setState({
          fee_balance: data[0].fee_balance,
        });
      }
    } catch (error) {
      console.error(error);
    }
  }
  async get_student_fee_details(e, i, j) {
    if (this.props.total_pay_amt == 0) {
      try {
        let headersList = {
          Accept: "*/*",
          "User-Agent": "Thunder Client (https://www.thunderclient.com)",
          "Content-Type": "application/json",
        };
        let bodyContent = JSON.stringify({
          reg_no: this.props.students_details?.student_details[0]?.id,
          months: e.split(","),
          class_id:
            this.props.students_details?.student_details[0]?.promotion_table
              ?.m_class?.id,
          transport_opt: false,
          paid_subject: false,
          s_type: 1,
          student_type_2: j,
          promotion_id:
            this.props.students_details?.student_details[0]?.promotion_table
              ?.id,
          session_data: {
            db_name: this.props.students_details?.db_name.split(".")[0],
            session_year:
              this.props.students_details?.session_resp[0]?.session_year,
          },
          transport_opt: i,
        });
        const result = fetch(
          Constants.API_NODE_URL + "get-student-fee-details",
          {
            method: "POST",
            body: bodyContent,
            headers: headersList,
          }
        )
          .then(async (res) => {
            const data = await res.json();
            console.log("data", data);
            return data;
          })
          .catch((err) => {
            debugLog(err);
          });
        return await result;
      } catch (error) {
        console.error(error);
      }
    } else {
      this.setState({ loader: false });
    }
  }

  getMonthName(monthNumber) {
    const date = new Date();
    date.setMonth(monthNumber - 1);
    return date.toLocaleString("en-US", { month: "short" }).toLocaleUpperCase();
  }
  render() {
    // console.log(this.state.fee_balance);
    // console.log("this.state.fee_data", this.state.fee_data);

    return (
      <View style={{ backgroundColor: Colors.backgroundColor, flex: 1 }}>
        <FeeScreenHeader
          onBack={() => this.onBack()}
          student_profile={{
            uri: Student_image(
              this.props.students_details.db_name.split(".")[0],
              this.props.students_details.student_details[0]?.profile_pic
            ),
          }}
          student_name={this.props.students_details?.student_details[0]?.name}
          school_name={this.props.students_details?.school_details[0]?.name}
          school_address={
            this.props.students_details?.school_details[0]?.address.length > 30
              ? this.props.students_details?.school_details[0]?.address.slice(
                0,
                30
              ) + "..."
              : this.props.students_details?.school_details[0]?.address
          }
          onFeeStructure={() => this.onFeeStructure()}
        />
       


        <FlatList
          contentContainerStyle={{ paddingBottom: 80 }}
          data={this.state.fee_data}
          renderItem={this.renderItem}
          ListHeaderComponent={this.listHeaderItem}
          keyExtractor={(item, index) => "key" + index}
          showsVerticalScrollIndicator={false}
        />

        {this.state.loader ? <Loader /> : null}
      </View>
    );
  }
}
const mapStateToProps = (state) => {
  const common = state.indexReducer;
  const Jaswant = state.indexReducerJaswant;
  const akshita = state.indexReducerAkshita;
  return {
    feeDetailList: akshita.feeDetailList,
    students_details: common.students_details,
    isLoading: common.isLoading,
    total_pay_amt: akshita.total_pay_amt,
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      setFeeDetailList: (list) => setFeeDetailList(list),
      hitFeeStatusApi: (param) => hitFeeStatusApi(param),
      setInvoiceDetails: (list) => setInvoiceDetails(list),
      hitInvoiceApi: (param) => hitInvoiceApi(param),
      settotalpayamount: (amt) => settotalpayamount(amt),
      // for invoice
      hitGetFeeReceiptApi: (param) => hitGetFeeReceiptApi(param),
      setFeeReceiptDetailList: (list) => setFeeReceiptDetailList(list),
    },
    dispatch
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    height: 80,
    padding: 10,
    paddingHorizontal: 20,
    backgroundColor: Colors.backgroundColor,
    elevation: 3,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },

  indicatorContainer: {
    flex: 1,
    padding: 20,
  },
  downloadBtn: {
    backgroundColor: "#EEEEEE",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "baseline",
  },
  labelContainer: {
    marginTop: 5,
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginHorizontal: 20,
    backgroundColor: "white",
    elevation: 0.5,
    borderRadius: 20,
    alignSelf: "center",
    // left:-20
  },
  labelText: {
    fontSize: 20,
    color: Colors.headerText,
    fontWeight: "bold",
  },
  status: {
    fontSize: 15,
    color: Colors.grayColor,
  },
  nextBtn: {
    alignSelf: "flex-end",
    marginBottom: 50,
  },
  text: {
    color: "red",
    fontSize: 18,
  },
});

export const FeeScreen1Memo = connect(
  mapStateToProps,
  mapDispatchToProps
)(React.memo(FeeScreen1));
