// import React, { Component } from "react";
// import {
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
//   SafeAreaView,
//   FlatList,
//   Alert,
// } from "react-native";
// import { bindActionCreators } from "redux";
// import { connect } from "react-redux";
// import { myStyle } from "../common/myStyle";
// import Constants, { debugLog } from "../common/Constants";
// import Colors from "../common/Colors";
// import RazorpayCheckout from "react-native-razorpay";
// import { setfeedetailslist } from "../redux_store/actions/indexActionAkshita";
// import { UpperCase } from "../common/CommonFunction";
// class PaymentScreen extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       otp: "",
//       orderId: "",
//     };
//   }

//   // to display fee table content
//   renderItem = (dataItem) => {
//     return (
//       <View
//         style={{
//           flexDirection: "row",
//           paddingLeft: 20,
//           flex: 1,
//           justifyContent: "center",
//           backgroundColor: Colors.whiteText,
//         }}
//       >
//         <View
//           style={{
//             borderColor: "lightgray",
//             flex: 4,
//             paddingTop: 8,
//             justifyContent: "center",
//           }}
//         >
//           <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
//             {dataItem.item.fee_head_name}
//           </Text>
//         </View>
//         <View
//           style={{
//             borderColor: "lightgray",
//             flex: 1,
//             justifyContent: "center",
//           }}
//         >
//           <Text
//             style={[myStyle.textNormal, { fontWeight: "700", fontSize: 13 }]}
//           >
//             {"₹"}
//             {parseInt(dataItem.item.amount)}
//           </Text>
//         </View>
//       </View>
//     );
//   };
//   // to dislay fee table heading
//   listHeaderComponent = () => {
//     return (
//       <View
//         style={{
//           flexDirection: "row",
//           flex: 1,
//           justifyContent: "center",
//           paddingLeft: 20,
//           paddingBottom: 5,
//           borderTopRightRadius: 20,
//           borderTopLeftRadius: 20,
//           backgroundColor: Colors.whiteText,
//         }}
//       >
//         <View
//           style={{
//             flex: 4,
//             justifyContent: "center",
//             backgroundColor: Colors.whiteText,
//           }}
//         >
//           <Text style={[myStyle.textBold, { fontSize: 14 }]}>
//             {"Particulars"}
//           </Text>
//         </View>
//         <View
//           style={{
//             flex: 1,
//             justifyContent: "center",
//             backgroundColor: Colors.whiteText,
//           }}
//         >
//           <Text style={[myStyle.textBold, { fontSize: 14 }]}>{"Amount"}</Text>
//         </View>
//       </View>
//     );
//   };
//   // to display fee table bottom component
//   listFooterComponent = () => {
//     return (
//       <View
//         style={{
//           flex: 1,
//           marginTop: 25,
//         }}
//       >
//         <View style={styles.rowOption}>
//           <View style={{ flex: 4, justifyContent: "center" }}>
//             <Text style={[myStyle.textBold, { fontSize: 14 }]}>
//               {" "}
//               {"Sub Total"}{" "}
//             </Text>
//           </View>

//           <View
//             style={{
//               flex: 2,
//               justifyContent: "center",
//               alignItems: "flex-end",
//             }}
//           >
//             <Text
//               style={[myStyle.textNormal, { fontSize: 14, fontWeight: "700" }]}
//             >
//               {" "}
//               {"₹ "}
//               {
//               this.props.route.params.late_fine_data ?  parseInt(
//                 this.props.total_pay_amt +
//                   this.props.route.params.late_fine_data
//               ):
//               parseInt(
//                 this.props.total_pay_amt
//               )
//               }{" "}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.rowOption}>
//           <View style={{ flex: 4, justifyContent: "center" }}>
//             <Text
//               style={[myStyle.textBold, { fontSize: 14, fontWeight: "700" }]}
//             >
//               {" "}
//               {"Discount"}{" "}
//             </Text>
//           </View>

//           <View
//             style={{
//               flex: 2,
//               justifyContent: "center",
//               alignItems: "flex-end",
//             }}
//           >
//             <Text
//               style={[
//                 myStyle.textNormal,
//                 { fontSize: 14, color: "#6BB893", fontWeight: "700" },
//               ]}
//             >
//               {" "}
//               {"-/-"}
//               {""}{" "}
//             </Text>
//           </View>
//         </View>

//         <View
//           style={[
//             styles.rowOption,
//             { borderBottomRightRadius: 20, borderBottomLeftRadius: 20 },
//           ]}
//         >
//           <View style={{ flex: 4, justifyContent: "center" }}>
//             <Text style={[myStyle.textBold, { fontSize: 14 }]}>
//               {" "}
//               {"Grand Total"}{" "}
//             </Text>
//           </View>

//           <View
//             style={{
//               flex: 2,
//               justifyContent: "center",
//               alignItems: "flex-end",
//             }}
//           >
//             <Text
//               style={[myStyle.textNormal, { fontSize: 16, fontWeight: "700" }]}
//             >
//               {" "}
//               {"₹ "}
//               {
//               this.props.route.params.late_fine_data ?  parseInt(
//                 this.props.total_pay_amt +
//                   this.props.route.params.late_fine_data
//               ):
//               parseInt(
//                 this.props.total_pay_amt
//               )
//               }{" "}
//             </Text>
//           </View>
//         </View>
//       </View>
//     );
//   };
//   onPressPay = async () => {
//     const { amount, orderId } = await this.get_order_id();
//     try {
//       RazorpayCheckout.open({
//         key: "rzp_test_XZXlIZEFXyAYyU",
//         amount: amount,
//         order_id: orderId,
//         name: this.props.students_details?.school_details[0]?.name,
//         description: "Payment for your School Fee",
//         image: "https://www.newpubliccollege.com/images/SCHOOL1.png",
//         currency: "INR",
//         prefill: {
//           contact: "Infra",
//           email: "harsh.infranix@gmail.com",
//         },
//         theme: { color: "#F37254" },
//       })
//         .then(async (res) => {
//           let headersList = {
//             Accept: "*/*",
//             "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//             "Content-Type": "application/json",
//           };
//           const install = this.props.route.params.fee_month
//             .map((e) => {
//               return e.installment_no;
//             })
//             .map((e) => {
//               return e;
//             });
//           let bodyContent = JSON.stringify({
//             txn_no: res.razorpay_payment_id,
//             reg_no: this.props.students_details?.student_details[0]?.reg_no,
//             promotion_id:
//               this.props.students_details?.student_details[0]?.promotion_table
//                 ?.id,
//             paid_amt:
//               this.props.total_pay_amt +
//               this.props.route.params.late_fine_data.amount,
//             amt_due:
//               this.props.total_pay_amt +
//               this.props.route.params.late_fine_data.amount,
//             rebate: 0,
//             exemption_amt: 0,
//             installments: install.toString(),
//             session: "2023-24",
//             balance: 0,
//             student_fee_details: this.props.payment_record,
//             full_paid: false,
//             paid_install_inc: this.props.route.params.fee_data.filter(
//               (data) => {
//                 return data.flag_status == 1;
//               }
//             ).length,
//             next_due_month_arr: this.props.route.params.fee_data
//               .filter((e) => e.flag_status === 0)
//               .map(({ flag_status, due_status, ...rest }) => rest),
//             user_name: this.props.students_details?.db_name.split(".")[0],
//           });
//           let response = await fetch(
//             Constants.API_NODE_URL + "create-st-transaction",
//             {
//               method: "POST",
//               body: bodyContent,
//               headers: headersList,
//             }
//           );
//           let data = await response.json();
//           if (data.status) {
//             this.props.navigation.navigate("StudentDetailsScreen");
//           }
//         })
//         .catch((err) => {
//           Alert.alert(err.description);
//         });
//     } catch (error) {
//       console.error(error);
//     }
//   };
//   async get_order_id() {
//     let headersList = {
//       Accept: "*/*",
//       "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//       "Content-Type": "application/json",
//     };

//     let bodyContent = JSON.stringify({
//       amount:
//         parseInt(
//           this.props.total_pay_amt +
//             this.props.route.params.late_fine_data.amount
//         ) * 10,
//       currency: "INR",
//     });

//     let response = await fetch(Constants.API_NODE_URL + "pay-st", {
//       method: "POST",
//       body: bodyContent,
//       headers: headersList,
//     });

//     let data = await response.json();
//     return ({ amount, orderId } = data);
//   }
//   onBack = () => {
//     this.props.navigation.goBack();
//   };
//   async get_student_fee_details(e) {
//     let arraysToCombine = [];
//     this.props.route.params.fee_month.map((e) => {
//       let bodyContent = JSON.stringify({
//         reg_no: this.props.students_details?.student_details[0]?.reg_no,
//         months: e.installment_months?.split(","),
//         class_id:
//           this.props.students_details?.student_details[0]?.promotion_table
//             ?.m_class?.id,
//         transport_opt: false,
//         paid_subject: false,
//         s_type: 1,
//         promotion_id:
//           this.props.students_details?.student_details[0]?.promotion_table?.id,
//         session_data: {
//           db_name: this.props.students_details?.db_name.split(".")[0],
//           session_year: "2023-24",
//         },
//       });

//       let headersList = {
//         Accept: "*/*",
//         "User-Agent": "Thunder Client (https://www.thunderclient.com)",
//         "Content-Type": "application/json",
//       };
//       fetch(Constants.API_NODE_URL + "get-student-fee-details", {
//         method: "POST",
//         body: bodyContent,
//         headers: headersList,
//       })
//         .then(async (res) => {
//           const data = await res.json();
//           arraysToCombine.push(data);
//           if (
//             arraysToCombine.length == this.props.route.params.fee_month.length
//           ) {
//             // Create a Map to store combined fee details by fee head
//             const combinedFeeDetails = new Map();

//             // Iterate through each array and merge fee details
//             arraysToCombine.forEach((feeDetailsArray) => {
//               feeDetailsArray.forEach((feeDetail) => {
//                 const { fee_head, amount, exemption, fee_head_name } =
//                   feeDetail;
//                 const existingDetail = combinedFeeDetails.get(fee_head);

//                 if (existingDetail) {
//                   // If the fee head already exists in the Map, update its amount and exemption
//                   existingDetail.amount = (
//                     parseFloat(existingDetail.amount) + parseFloat(amount)
//                   ).toString();
//                   existingDetail.exemption =
//                     parseFloat(existingDetail.exemption) +
//                     parseFloat(exemption);
//                 } else {
//                   // If the fee head doesn't exist in the Map, add it
//                   combinedFeeDetails.set(fee_head, {
//                     fee_head,
//                     amount: this.calculateTotalPayableAmount(amount, exemption),
//                     exemption: parseInt(exemption),
//                     fee_head_name,
//                     payable_amt: parseInt(amount),
//                     fee_type: 0,
//                   });
//                 }
//               });
//             });
//             const combinedFeeArray = [...combinedFeeDetails.values()];
//             if (this.props.route.params.late_fine_data.amount > 0) {
//               combinedFeeArray.push(this.props.route.params.late_fine_data);
//             }
//             this.props.setfeedetailslist(combinedFeeArray);
//           }
//         })
//         .catch((err) => {
//           debugLog(err);
//         });
//     });
//   }
//   getMonthName(monthNumber) {
//     const date = new Date();
//     date.setMonth(monthNumber - 1);
//     return date.toLocaleString("en-US", { month: "short" }).toLocaleUpperCase();
//   }
//   componentDidMount() {
//     this.get_student_fee_details();
//   }
//   calculateTotalPayableAmount(totalAmount, discountPercentage = 0) {
//     // Ensure discountPercentage is in decimal form (e.g., 10% as 0.10)
//     discountPercentage = discountPercentage / 100;

//     // Calculate the total payable amount
//     var totalPayableAmount = totalAmount - discountPercentage * totalAmount;

//     return totalPayableAmount;
//   }
//   render() {
//     // debugLog(this.props.students_details?.school_details[0]?.name)

//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.container}>
//           {/* header */}
//           <View
//             style={[
//               myStyle.myshadow,
//               {
//                 borderBottomRightRadius: 20,
//                 borderBottomLeftRadius: 20,
//                 backgroundColor: "white",
//                 elevation: 3,
//                 paddingVertical: 12,
//                 paddingBottom: 20,
//                 paddintTop: 12,
//               },
//             ]}
//           >
//             <View
//               style={{
//                 flexDirection: "row",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <TouchableOpacity
//                 onPress={() => this.onBack()}
//                 style={{ position: "absolute", left: 0, padding: 15 }}
//               >
//                 <Image
//                   source={require("../../assets/back.png")}
//                   style={{ height: 17, width: 17, resizeMode: "contain" }}
//                 />
//               </TouchableOpacity>
//               <Text style={[myStyle.textBold, { fontSize: 14 }]}>
//                 {UpperCase("Due-Fee")}
//               </Text>
//             </View>
//             <View
//               style={{
//                 flexDirection: "row",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 paddingHorizontal: 20,
//                 marginTop: 30,
//               }}
//             >
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <Image
//                   source={{
//                     uri:
//                     Constants.STUDENT_IMAGE_URL +
//                     this.props.students_details.student_details[0]
//                       ?.profile_pic,
//                   }}
//                   style={{
//                     height: 54,
//                     width: 54,
//                     // resizeMode: "contain",
//                     marginHorizontal: 10,
//                     borderRadius: 20,
//                   }}
//                 />
//                 <View style={{ marginLeft: 7 }}>
//                   <Text
//                     style={[
//                       myStyle.textBold,
//                       { fontSize: 15, color: "#28293D" },
//                     ]}
//                   >
//                     {this.props.students_details?.student_details[0]?.name}{" "}
//                   </Text>
//                   <Text
//                     style={[
//                       myStyle.textNormal,
//                       { fontSize: 12, marginTop: 3, color: "#909090" },
//                     ]}
//                   >
//                     {"Student ID : " +
//                       this.props.students_details?.student_details[0]
//                         ?.reg_no}{" "}
//                   </Text>
//                   {/* <Text style={[myStyle.textNormal, { fontSize: 14, marginTop: 3, color: '#28293D' }]}>{this.getMonthName(a[0][0])}{' - ' +this.getMonthName(a[0][a[0].length-1])} </Text> */}
//                 </View>
//               </View>
//               {/* <View
//                 style={{
//                   paddingHorizontal: 10,
//                   paddingVertical: 4,
//                   borderRadius: 10,
//                   borderWidth: 1,
//                   borderColor: Colors.lightGray,
//                 }}
//               >
//                 <Text
//                   style={[
//                     myStyle.textNormal,
//                     {
//                       fontSize: 12,
//                       color: Colors.grayColor,
//                       textAlign: "center",
//                     },
//                   ]}
//                 >
//                   {"Due Date"}{" "}
//                 </Text>
//                 <Text style={[myStyle.textNormal, { fontSize: 16 }]}>
//                   {"28 July 21"}{" "}
//                 </Text>
//               </View> */}
//             </View>
//           </View>
//           <View
//             style={[
//               myStyle.myshadow,
//               {
//                 marginHorizontal: 25,
//                 marginTop: 12,
//                 paddingTop: 11,
//                 paddingBottom: 5,
//                 backgroundColor: Colors.whiteText,
//                 elevation: 3,
//                 borderRadius: 20,
//               },
//             ]}
//           >
//             <FlatList
//               data={this.props.payment_record}
//               renderItem={this.renderItem}
//               keyExtractor={(item, index) => "key" + index}
//               ListHeaderComponent={this.listHeaderComponent}
//               ListFooterComponent={this.listFooterComponent}
//             />
//   </View>
//   <View style={{ paddingHorizontal: 30 }}>
//     <TouchableOpacity
//       style={styles.btn}
//       onPress={() => {
//         this.onPressPay();
//       }}
//     >
//       <Text
//         style={[
//           myStyle.textBold,
//           { color: Colors.whiteText, fontSize: 14 },
//         ]}
//       >
//         {"Pay Now"}
//       </Text>
//     </TouchableOpacity>
//   </View>
// </View>
//       </SafeAreaView>
//     );
//   }
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
  btn: {
    height: 50,
    width: '95%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.blue,
    borderRadius: 20,
    marginTop: 25,
    alignSelf: 'center',
  },
  txtinput: {
    height: 40,
    height: 65,
    width: 65,
    backgroundColor: Colors.backgroundColor,
    borderRadius: 10,
    paddingLeft: 25,
    fontSize: 30,
    elevation: 5,
  },
  rowOption: {
    flexDirection: 'row',
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'space-between',
    backgroundColor: Colors.whiteText,
    borderTopWidth: 1,
    paddingLeft: 10,
    paddingRight: 20,
    borderColor: Colors.lightGray,
    // backgroundColor:'green'
  },
});
// const mapStateToProps = (state) => {
//   const common = state.indexReducer;
//   const akshita = state.indexReducerAkshita;
//   return {
//     students_details: common.students_details,
//     total_pay_amt: akshita.total_pay_amt,
//     payment_record: akshita.payment_record,
//   };
// };
// const mapDispatchToProps = (dispatch) => {
//   return bindActionCreators(
//     {
//       setfeedetailslist: (amt) => setfeedetailslist(amt),
//     },
//     dispatch
//   );
// };
// export default connect(mapStateToProps, mapDispatchToProps)(PaymentScreen);
import React, { useState, useEffect } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  FlatList,
  Alert,
} from 'react-native';
import { connect } from 'react-redux';
import {
  setfeedetailslist,
  setSchoolDetailList,
  settotalpayamount,
} from '../redux_store/actions/indexActionAkshita';
import { UpperCase } from '../common/CommonFunction';
import Constants, { Student_image, debugLog } from '../common/Constants';
import Colors from '../common/Colors';
import RazorpayCheckout from 'react-native-razorpay';
import { bindActionCreators } from 'redux';
import { myStyle } from '../common/myStyle';
import SuccessModal from '../components/SuccessModal';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
function PaymentScreen(props) {
  const [otp, setOtp] = useState('');
  const [orderId, setOrderId] = useState('');
  const [visible, setvisible] = useState(false);
  useEffect(() => {
    getStudentFeeDetails();
  }, []);

  const navigation = useNavigation();

  const renderItem = dataItem => {

    return (
      <View
        style={{
          flexDirection: 'row',
          paddingLeft: 20,
          flex: 1,
          justifyContent: 'center',
          backgroundColor: Colors.whiteText,
        }}>
        <View
          style={{
            borderColor: 'lightgray',
            flex: 3,
            paddingTop: 8,
            justifyContent: 'center',
          }}>
          <Text style={[myStyle.textNormal, { fontSize: 13 }]}>
            {dataItem.item.fee_head_name?.split('~')?.[0]}
            {dataItem?.item?.exemption != 0 &&
              ' ~ (' + dataItem?.item?.exemption + '%)'}
          </Text>
        </View>
        <View
          style={{
            borderColor: 'lightgray',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'flex-end',
            marginRight: 18,
          }}>
          <Text style={[myStyle.textNormal, { fontWeight: '700', fontSize: 13 }]}>
            {/* {'₹'} */}
            {/* {parseInt(dataItem.item.amount).toFixed(2)} */}
            {/* {Number(dataItem?.item?.amount || 0).toFixed(2)} */}
            {dataItem?.item?.amount
              ? `₹${Number(dataItem.item.payable_amt).toFixed(2)}`
              : ''}
          </Text>
        </View>
      </View>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View

        style={{
          flexDirection: 'row',
          flex: 1,
          justifyContent: 'center',
          paddingLeft: 20,
          paddingBottom: 5,
          borderTopRightRadius: 20,
          borderTopLeftRadius: 20,
          backgroundColor: Colors.whiteText,
        }}>
        <View
          style={{
            flex: 4,
            justifyContent: 'center',
            backgroundColor: Colors.whiteText,
          }}>
          <Text style={[myStyle.textBold, { fontSize: 14 }]}>
            {'Particulars'}
          </Text>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            backgroundColor: Colors.whiteText,
          }}>
          <Text style={[myStyle.textBold, { fontSize: 14 }]}>{'Amount'}</Text>
        </View>
      </View>
    );
  };

  const listFooterComponent = () => {
    const totalAmount = props.payment_record.reduce(
      (sum, fee) =>
        sum +
        (typeof fee.amount === 'string'
          ? parseInt(fee.payable_amt, 10)
          : fee.amount),
      0,
    );
    return (
      <View style={{ flex: 1, marginTop: 25 }}>
        <View style={styles.rowOption}>
          <View style={{ flex: 4, justifyContent: 'center' }}>
            <Text style={[myStyle.textBold, { fontSize: 14 }]}>
              {'Sub Total'}
            </Text>
          </View>

          <View
            style={{
              flex: 2,
              justifyContent: 'center',
              alignItems: 'flex-end',
              marginLeft: 15,
              // backgroundColor:'red'
            }}>
            <Text
              style={[myStyle.textNormal, { fontSize: 14, fontWeight: '700' }]}>
              {'₹ '}
              {parseInt(totalAmount).toFixed(2)}
            </Text>
          </View>
        </View>

        {/* <View style={styles.rowOption}>
          <View style={{ flex: 4, justifyContent: "center" }}>
            <Text
              style={[myStyle.textBold, { fontSize: 14, fontWeight: "700" }]}
            >
              {"Discount"}
            </Text>
          </View>

          <View
            style={{
              flex: 2,
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            <Text
              style={[
                myStyle.textNormal,
                { fontSize: 14, color: "#6BB893", fontWeight: "700" },
              ]}
            >
              {"-"}
              {""}
            </Text>
          </View>
        </View> */}

        <View
          style={[
            styles.rowOption,
            { borderBottomRightRadius: 20, borderBottomLeftRadius: 20 },
          ]}>
          <View style={{ flex: 4, justifyContent: 'center' }}>
            <Text style={[myStyle.textBold, { fontSize: 14 }]}>
              {'Grand Total'}
            </Text>
          </View>

          <View
            style={{
              flex: 2,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}>
            <Text
              style={[
                myStyle.textNormal,
                { fontSize: 16, fontWeight: '700', marginLeft: 10 },
              ]}>
              {'₹ '}
              {/* {props.route.params.late_fine_data
                ? parseInt(
                    props.total_pay_amt + props.route.params.late_fine_data
                  )
                : parseInt(props.total_pay_amt)} */}
              {parseInt(totalAmount).toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const onPressPay = async () => {
    const { amount, orderId } = await getOrderId();
    const late_fee = props.route.params.late_fine_data?.amount
      ? props.route.params.late_fine_data?.amount
      : 0;
    const fee_months = props.route.params.fee_month?.map((item) => item?.deposit_month.toString())
    // console.log(fee_months);

    const tt = props.route.params.fee_data?.installments
      .filter(
        (item) =>
          Number(item.installment_no) > props.route.params.fee_data?.paid_installments
      )
      ?.filter((item, index) => {
        return !fee_months.includes(item.installment_months);
      });

    // console.log(props.students_details?.school_details[0]?.name, 'razorpY=====>>>>>>', 'AMOUNT', amount, 'ORDERID', orderId, 'latefee', late_fee, 'imgggggggggggggggg', schoolImageUri);
    // return
    try {
      RazorpayCheckout.open({ 
        key: 'rzp_test_6gT2vefDQ9P6qA',
        amount: parseFloat(amount).toFixed(2),
        order_id: orderId,
        name: props.students_details?.school_details[0]?.name,
        description: 'Payment for your School Fee',
        image: 'https://demoapps.in/shafi/Shafi_logo678925.png',   // ✅ Use your AsyncStorage-based school image

        // image:
        //   Constants.API_NODE_URL +
        //   'files/Schools/' +
        //   props.students_details?.db_name?.split('.')[0] +
        //   '/' +
        //   props.schoolDetailsList?.school_details[0]?.cover_name,
        currency: 'INR',
        prefill: {
          contact: 'Infra',
          email: 'harsh.infranix@gmail.com',
        },
        theme: { color: Colors.blue },
      })
        .then(async res => {
          if (res) {
            const today = new Date();

            const year = today.getFullYear();
            const month = (today.getMonth() + 1).toString().padStart(2, '0'); // Add leading zero if needed
            const day = today.getDate().toString().padStart(2, '0'); // Add leading zero if needed

            // Combine into desired format
            const formattedDate = `${year}-${month}-${day}`;

            let headersList = {
              Accept: '*/*',
              'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
              'Content-Type': 'application/json',
            };
            const validAmount = parseFloat(amount) || 0; // Default to 0 if amount is invalid
            const validLateFee = parseFloat(late_fee) || 0; // Default to 0 if late_fee is invalid

            const totalAmount = validAmount + validLateFee;

            const install = props.route.params.fee_month
              .map(e => e.installment_no)
              .map(e => e);
            const exemptionAmount = sortedData?.reduce((sum, item) => {
              return sum + (Number(item.amount) * Number(item.exemption)) / 100;
            }, 0);
            let bodyContent = JSON.stringify({
              // txn_no: res.razorpay_payment_id,
              reg_no: props.students_details?.student_details[0]?.id,
              promotion_id:
                props.students_details?.student_details[0]?.promotion_table?.id,
              p_id: props.students_details?.student_details[0]?.promotion_table
                ?.id,
              paid_amt: totalAmount,
              total_amt: totalAmount,
              rebate: 0,
              exemption_amt: exemptionAmount,
              installments: install.toString(),
              // session: "2023-24",
              session: props.students_details?.session_resp[0]?.session_year,
              collection_exec_id: 7,
              balance: 0,
              student_fee_details: props.payment_record,
              full_paid: false,
              paid_install_inc:
                props.route.params.fee_data.installments?.filter(
                  data => data.flag_status === 1,
                ).length,
              next_due_month_arr: tt,
              user_name: props.students_details?.db_name.split('.')[0],
              pay_mode: 2,
              transaction_date: formattedDate,
              session_data: {
                db_name: props.students_details.db_name.split('.')[0],
                session_year:
                  props.students_details?.session_resp[0]?.session_year,
              },
              fee_remark: '-',
              installment_months: props.route.params.fee_month
                .map(item => {
                  return item?.installment_months?.split(',');
                })
                .flat()
                .join(','),
              payment_gateway: 'Online',
              rct_prefix: { start: 1, digits: 5, prefix: 'RCT' },
            });
            console.log("bodyContent=====anaassssssssssss>>", bodyContent);
            // return
            let response = await fetch(
              Constants.API_NODE_URL + 'create-st-transaction',
              {
                method: 'POST',
                body: bodyContent,
                headers: headersList,
              },
            );
            let data = await response.json();
            console.log('data================>>>>', data);

            if (data) {
              setvisible(true);
            }


          }

          // navigation.goBack();
        })
        .catch(err => {
          console.warn(err);
          Alert.alert(err.description);
        });
    } catch (error) {
      console.error(error);
    }
  };

  ///not-working
  async function getOrderId() {
    const late_fee = props.route.params.late_fine_data?.amount || 0;
    const balance_fee = props.route.params.fee_balance || 0;

    const amount = parseInt(props.total_pay_amt + late_fee + balance_fee);



    try {
      const response = await axios.post(Constants.API_NODE_URL + 'pay-st', {
        amount: amount,
        currency: 'INR',
      });

      const data = response.data;
      console.log('data====>>>>', data);

      return { amount: data.amount, orderId: data.orderId };
    } catch (error) {
      console.error('Error fetching order ID:', error);
      throw error; // or return null if you want to handle it silently
    }
  }

  const onBack = () => {
    props.navigation.goBack();
  };

  async function getStudentFeeDetails() {
    let arraysToCombine = [];

    // props.route.params.fee_month.map((e, i) => {
    let bodyContent = JSON.stringify({
      reg_no: props.students_details?.student_details[0]?.id,
      months: props.route.params.fee_month?.map((item) => item?.installment_months),
      class_id:
        props.students_details?.student_details[0]?.promotion_table?.m_class
          ?.id,
      paid_subject: props.route.params?.fee_data?.paid_subject,
      transport_opt: props.route.params?.fee_data?.transport_opt,
      student_type_2: props.route.params?.fee_data?.student_type_2,
      s_type: 1,
      promotion_id:
        props.students_details?.student_details[0]?.promotion_table?.id,
      amt_due: 0,
      is_new: props.students_details?.promotion_table?.is_new
      ,
      fee_setting_data: props.students_details?.school_details[1],
      session_data: {
        db_name: props.students_details?.db_name.split('.')[0],
        session_year: props.students_details?.session_resp[0]?.session_year,
      },
      session_start: 4

    });
    console.log("bodyContent", bodyContent);

    let headersList = {
      Accept: '*/*',
      'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
      'Content-Type': 'application/json',
    };
    fetch(Constants.API_NODE_URL + 'get-student-fee-details', {
      method: 'POST',
      body: bodyContent,
      headers: headersList,
    })
      .then(async res => {
        // console.warn(await res.json());
        const data = await res.json();

        arraysToCombine.push(data);
        // if (arraysToCombine.length === props.route.params.fee_month.length) {
        const combinedFeeDetails = new Map();
        let totalExemptionAmount = 0;
        arraysToCombine.forEach(feeDetailsArray => {
          feeDetailsArray.forEach(feeDetail => {
            const { fee_head, amount, exemption, fee_head_name } = feeDetail;
            const existingDetail = combinedFeeDetails.get(fee_head);

            // Calculate the discounted amount based on exemption percentage
            const finalAmountAfterExemption = (
              parseFloat(amount) -
              (parseFloat(amount) * parseFloat(exemption)) / 100
            ).toFixed(2); // Ensure two decimal precision for the final amount
            const finalAmountExemption =
              (parseFloat(amount) * parseFloat(exemption)) / 100;

            // Sum all exemption amounts
            totalExemptionAmount += finalAmountExemption;
            if (existingDetail) {
              // Combine amounts after applying the exemption
              existingDetail.amount = (
                parseFloat(existingDetail.amount) +
                parseFloat(finalAmountAfterExemption)
              ).toString();

              // Add exemption (assuming it is the same for each fee detail, if needed, sum or update as required)
              existingDetail.exemption =
                parseFloat(existingDetail.exemption) +
                parseFloat(exemption);
            } else {
              // Create new entry for the fee_head with the initial discounted amount
              combinedFeeDetails.set(fee_head, {
                fee_head,
                amount: amount, // Amount after exemption is applied
                exemption: parseInt(exemption),
                fee_head_name: fee_head_name,
                payable_amt: parseFloat(finalAmountAfterExemption),
                fee_type: 0,
              });
            }
          });
        });

        const combinedFeeArray = [...combinedFeeDetails.values()];

        if (props.route.params.late_fine_data?.amount > 0) {
          combinedFeeArray.push(props.route.params.late_fine_data);
        }
        if (props.route.params.fee_balance != '') {
          combinedFeeArray.push({
            fee_head: combinedFeeArray.length + 1,
            amount: calculateTotalPayableAmount(
              props.route.params.fee_balance,
              0,
            ),
            exemption: parseInt(0),
            fee_head_name:
              'Fee Balance ' + parseInt(combinedFeeArray.length + 1),
            payable_amt: parseInt(props.route.params.fee_balance),
            fee_type: 0,
          });
        }
        console.log('combinedFeeArray', combinedFeeArray);

        props.setfeedetailslist(combinedFeeArray);
        // }
      })
      .catch(err => {
        console.log(err);
      })
      .finally(() => {
        console.log('Loaded');
      });
    // });
  }

  function getMonthName(monthNumber) {
    const date = new Date();
    date.setMonth(monthNumber - 1);
    return date.toLocaleString('en-US', { month: 'short' }).toLocaleUpperCase();
  }

  function calculateTotalPayableAmount(totalAmount, discountPercentage = 0) {
    discountPercentage = discountPercentage / 100;
    var totalPayableAmount = totalAmount - discountPercentage * totalAmount;
    return totalPayableAmount;
  }
  async function get_school_data() {
    let headersList = {
      Accept: '*/*',
      'User-Agent': 'Thunder Client (https://www.thunderclient.com)',
      'Content-Type': 'application/json',
    };

    let bodyContent = JSON.stringify({
      session_data: {
        db_name: props.students_details?.db_name.split('.')[0],
        session: props.students_details?.session_resp[0]?.session_year,
      },
    });

    let response = await fetch(
      Constants.API_NODE_URL + 'get-st-school-details',
      {
        method: 'POST',
        body: bodyContent,
        headers: headersList,
      },
    ).finally(() => { });
    let data = await response.json();
    props.setSchoolDetailList(data);
  }
  useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', async () => {
      // The screen is focused
      get_school_data();
      getStudentFeeDetails();
    });
    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  }, [props.navigation]);

  // console.error(totalAmount);

  const sortedData = props?.payment_record?.sort((a, b) => {
    // Check if `fee_head_name` contains a `~`
    const hasTildeA = a.fee_head_name?.includes('~');
    const hasTildeB = b.fee_head_name?.includes('~');

    if (hasTildeA && hasTildeB) {
      // Sort by the number after `~` if both have it
      const numA = parseInt(a.fee_head_name.split('~')[1], 10);
      const numB = parseInt(b.fee_head_name.split('~')[1], 10);
      return numA - numB;
    } else if (hasTildeA) {
      // Keep entries with `~` before those without
      return -1;
    } else if (hasTildeB) {
      return 1;
    } else {
      // If neither has `~`, maintain original order
      return 0;
    }
  });
  // console.log("props?.payment_record",props?.payment_record);
  const [schoolData, setSchoolData] = useState(null);

  useEffect(() => {

    const fetchSchoolData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('school_data');
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setSchoolData(parsedData);
        } else {
          console.warn('No school data found');
        }
      } catch (error) {
        console.error('Error reading school data:', error);
      }
    };


    fetchSchoolData();
    console.log('log-------from---schooldat=====>>>>>', schoolData);

  }, []);

  const schoolImageUri =
    schoolData?.db_name && schoolData?.logo_name
      ? `http://schoolmantra.in:5500/v1/files/Schools/sps5/${schoolData?.logo_name}`
      : '../assets/logo';
  //       const exemptionAmount = sortedData.map(item => 
  //   (Number(item.amount) * Number(item.exemption)) / 100
  // );

  // const exemptionAmount = (Number(sortedData[0]?.amount) * Number(sortedData[0]?.exemption)) / 100;



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <View
          style={[
            myStyle.myshadow,
            {
              borderBottomRightRadius: 20,
              borderBottomLeftRadius: 20,
              backgroundColor: 'white',
              elevation: 3,
              paddingVertical: 12,
              paddingBottom: 20,
              paddintTop: 12,
            },
          ]}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TouchableOpacity
              onPress={() => onBack()}
              style={{ position: 'absolute', left: 0, padding: 15 }}>
              <Image
                source={require('../../assets/back.png')}
                style={{ height: 17, width: 17, resizeMode: 'contain' }}
              />
            </TouchableOpacity>
            <Text style={[myStyle.textBold, { fontSize: 14 }]}>
              {UpperCase('Due-Fee')}
            </Text>
            <View style={{ position: 'absolute', right: 15 }}>
              <Text
                style={[
                  myStyle.textBold,
                  { fontSize: 11, color: 'rgba(0,0,0,0.7)' },
                ]}>
                {props.students_details?.session_resp[0]?.session_year}
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              marginTop: 30,
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{
                  uri: Student_image(
                    props.students_details?.db_name.split('.')[0],
                    props.students_details.student_details[0]?.profile_pic,
                  ),
                }}
                style={{
                  height: 54,
                  width: 54,
                  marginHorizontal: 10,
                  borderRadius: 20,
                  borderWidth: 0.5,       // Always show the border
                  borderColor: 'grey',
                }}
              />
              <View style={{ marginLeft: 7 }}>
                <Text
                  style={[myStyle.textBold, { fontSize: 15, color: '#28293D' }]}>
                  {props.students_details?.student_details[0]?.name}
                </Text>
                <Text
                  style={[
                    myStyle.textNormal,
                    { fontSize: 12, marginTop: 3, color: '#909090' },
                  ]}>
                  {'ST' + props.students_details?.student_details[0]?.id}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View
          style={[
            myStyle.myshadow,
            {
              marginHorizontal: 25,
              marginTop: 12,
              paddingTop: 11,
              paddingBottom: 5,
              backgroundColor: Colors.whiteText,
              elevation: 3,
              borderRadius: 20,
            },
          ]}>
          <FlatList
            data={sortedData}
            renderItem={renderItem}
            keyExtractor={(item, index) => 'key' + index}
            ListHeaderComponent={listHeaderComponent}
            ListFooterComponent={listFooterComponent}
          />
        </View>
        <View style={{ paddingHorizontal: 30 }}>
          <TouchableOpacity style={styles.btn} onPress={onPressPay}>
            <Text
              style={[
                myStyle.textBold,
                { color: Colors.whiteText, fontSize: 14 },
              ]}>
              {'Pay Now'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <SuccessModal
        visible={visible}
        onContinue={() => {
          props.settotalpayamount(0);
          props.navigation.replace('StudentDetailsScreen');
        }}
      />
      {/* <SuccessModal
        visible={visible}
        onContinue={() => {
          setvisible(false);
          props.settotalpayamount(0);
          navigation.replace('FeeReciept', {
            rct_id: 3033,
            schoolName: 'Springfield Public School',   // dummy name
            schoolAddress: '123 Main Street, Cityville' // dummy address
          });
        }}
      /> */}

    </SafeAreaView>
  );
}
const mapStateToProps = state => {
  const common = state.indexReducer;
  const akshita = state.indexReducerAkshita;

  return {
    students_details: common.students_details,
    total_pay_amt: akshita.total_pay_amt,
    schoolDetailsList: akshita.schoolDetailsList,
    payment_record: akshita.payment_record,
  };
};
const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      setfeedetailslist: amt => setfeedetailslist(amt),
      setSchoolDetailList: list => setSchoolDetailList(list),
      settotalpayamount: amt => settotalpayamount(amt),
    },
    dispatch,
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(PaymentScreen);
