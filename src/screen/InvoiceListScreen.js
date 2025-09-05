// import React, { Component } from "react";
// import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import Share from 'react-native-share';
// import { connect } from "react-redux";
// import { bindActionCreators } from "redux";
// import Colors from "../common/Colors";
// import { debugLog } from "../common/Constants";
// import { myStyle } from "../common/myStyle";
// import FeeScreenHeader from "../components/FeeScreenHeader";
// import { Loader } from "../components/Loader";
// import { setFeeReceiptDetailList } from "../redux_store/actions/indexActionAkshita";
// import { hitGetFeeReceiptApi } from "../redux_store/actions/indexActionApi";

// class InvoiceListScreen extends Component {
//     constructor(props) {
//         super(props)
//         this.state = {
//         }
//     }

//     onDownload = (item) => {
//         let params = {
//             "school": {
//                 "stu_id": 64,
//                 "fee_txn": "INV - 1",
//                 "session_year": "21-22"
//             }
//         }
//         this.props.hitGetFeeReceiptApi(params).then(res => {
//             debugLog('feeReceipt', res.school)
//             this.props.setFeeReceiptDetailList(res.school)
//             this.props.navigation.navigate('FeeSlipMemo')
//         })
//     }

//     onInvoiceHeader = (item) => {
//         let params = {
//             "school": {
//                 "stu_id": 64,
//                 "fee_txn": "INV - 1",
//                 "session_year": "21-22"
//             }
//         }
//         this.props.hitGetFeeReceiptApi(params).then(res => {
//             debugLog('feeReceipt', res.school)
//             this.props.setFeeReceiptDetailList(res.school)
//             this.props.navigation.navigate('InvoiceScreen')
//         })
//     }

//     // for share
//     captureAndShareScreenshot = () => {
//         let options = {
//             title: 'Share Title',
//             message: 'Share Message',
//             // url: urlString,
//             // type: 'image/jpeg',
//             type: 'simple/txt'
//         };
//         Share.open(options)
//             .then((res) => {
//                 console.log(res);
//             })
//             .catch((err) => {
//                 err && console.log(err);
//             });
//     };

//     onFeeStructure = () => {
//         this.props.navigation.navigate('FeeStructureScreenMemo')
//     }

//     // to display invoice table content
//     renderItem = (dataItem) => {
//         return (
//             <TouchableOpacity
//                 onPress={() => this.onInvoiceHeader()}
//                 style={{ marginHorizontal: 25, backgroundColor: 'white', elevation: 3, borderRadius: 20, marginTop: 12 }} >
//                 <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 }} >

//                     <View style={{ flexDirection: 'row', alignItems: 'center' }} >

//                         <View style={{ paddingHorizontal: 10, paddingVertical: 15, marginRight: 15, borderWidth: 1, borderColor: '#219653', borderRadius: 20 }} >
//                             <Text style={[myStyle.textBold, { color: '#219653', fontSize: 12, textAlign: 'center' }]} >{dataItem.item.invoice_status} </Text>
//                         </View>

//                         <View>
//                             <Text style={[myStyle.textNormal, { fontSize: 14, }]} >{dataItem.item.invoice_number} </Text>
//                             <Text style={[myStyle.textNormal, { fontSize: 14, }]}>{dataItem.item.invoice_date} </Text>

//                         </View>

//                     </View>

//                     <View style={{ flexDirection: 'row', alignItems: 'center', }} >
//                         <Text style={[myStyle.textNormal, { fontSize: 14, }]} >{'Rs'} {dataItem.item.invoice_amount} </Text>
//                         <Image
//                             source={require('../../assets/next_button.png')}
//                             style={{ height: 20, width: 20, resizeMode: 'contain' }}
//                         />
//                     </View>

//                 </View>

//                 <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: 'lightgray' }} >

//                     <TouchableOpacity
//                         onPress={() => this.captureAndShareScreenshot()}
//                         style={{ flex: 1, alignItems: 'center', paddingVertical: 8 }} >
//                         <Text style={[myStyle.textNormal, { fontSize: 14, }]}>{'Share'} </Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         onPress={() => this.onDownload()}
//                         style={{ flex: 1, borderLeftWidth: 1, borderColor: 'lightgray', alignItems: 'center', paddingVertical: 8 }} >
//                         <Text style={[myStyle.textNormal, { fontSize: 14, }]}>{'Download'} </Text>
//                     </TouchableOpacity>
//                 </View>
//             </TouchableOpacity>
//         )
//     }

//     onBack = () => {
//         this.props.navigation.goBack()
//     }

//     render() {
//         return (
//             <SafeAreaView style={styles.container} >
//                 <View style={{ backgroundColor: Colors.backgroundColor, flex: 1, }}>

//                     {/* header */}
//                     <FeeScreenHeader
//                         onBack={() => this.onBack()}
//                         student_profile={{ uri: this.props.students_details.profile_pic }}
//                         student_name={this.props.students_details.student_name}
//                         school_name={this.props.students_details.school_name}
//                         school_address={this.props.students_details.school_address}
//                         onFeeStructure={() => this.onFeeStructure()} />

//                     <FlatList
//                         contentContainerStyle={{ paddingBottom: 80 }}
//                         data={this.props.invoiceList}
//                         renderItem={this.renderItem}
//                         keyExtractor={(item, index) => 'key' + index}
//                         showsVerticalScrollIndicator={false}
//                     />
//                 </View>

//                 {
//                     this.props.isLoading ?
//                         <Loader />
//                         : null
//                 }
//             </SafeAreaView>

//         )
//     }
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         // padding: 40,
//         backgroundColor: Colors.backgroundColor
//     },
// })

// const mapStateToProps = (state) => {
//     const common = state.indexReducer;
//     const akshita = state.indexReducerAkshita;
//     const jaswant = state.indexReducerJaswant;

//     return {
//         invoiceList: akshita.invoiceList,
//         students_details: common.students_details,
//         isLoading: common.isLoading,
//     }
// }

// const mapDispatchToProps = (dispatch) => {
//     return bindActionCreators({

//         hitGetFeeReceiptApi: (param) => hitGetFeeReceiptApi(param),
//         setFeeReceiptDetailList: (list) => setFeeReceiptDetailList(list)

//     }, dispatch)
// }

// export default connect(mapStateToProps, mapDispatchToProps)(InvoiceListScreen)
import React from 'react';
import {connect, useDispatch, useSelector} from 'react-redux';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Share from 'react-native-share';
import {bindActionCreators} from 'redux';
import Colors from '../common/Colors';
import {debugLog} from '../common/Constants';
import {myStyle} from '../common/myStyle';
import FeeScreenHeader from '../components/FeeScreenHeader';
import {Loader} from '../components/Loader';
import {setFeeReceiptDetailList} from '../redux_store/actions/indexActionAkshita';
import {hitGetFeeReceiptApi} from '../redux_store/actions/indexActionApi';

const InvoiceListScreen = () => {
  const students_details = useSelector(
    state => state.indexReducer.students_details,
  );
  const invoiceList = useSelector(
    state => state.indexReducerAkshita.invoiceList,
  );
  const isLoading = useSelector(state => state.indexReducer.isLoading);
  const dispatch = useDispatch();

  const onDownload = () => {
    const params = {
      school: {
        stu_id: 64,
        fee_txn: 'INV - 1',
        session_year: '21-22',
      },
    };
    dispatch(hitGetFeeReceiptApi(params)).then(res => {
      debugLog('feeReceipt', res.school);
      dispatch(setFeeReceiptDetailList(res.school));
      // this.props.navigation.navigate('FeeSlipMemo');
    });
  };

  const onInvoiceHeader = () => {
    const params = {
      school: {
        stu_id: 64,
        fee_txn: 'INV - 1',
        session_year: '21-22',
      },
    };
    dispatch(hitGetFeeReceiptApi(params)).then(res => {
      debugLog('feeReceipt', res.school);
      dispatch(setFeeReceiptDetailList(res.school));
      // this.props.navigation.navigate('InvoiceScreen');
    });
  };

  const captureAndShareScreenshot = () => {
    const options = {
      title: 'Share Title',
      message: 'Share Message',
      type: 'simple/txt',
    };
    Share.open(options)
      .then(res => {
        console.log(res);
      })
      .catch(err => {
        err && console.log(err);
      });
  };

  const onFeeStructure = () => {
    // this.props.navigation.navigate('FeeStructureScreenMemo');
  };

  const onBack = () => {
    // this.props.navigation.goBack();
  };
  const renderItem = dataItem => {
    return (
      <>
        <TouchableOpacity
          onPress={onInvoiceHeader}
          style={{
            marginHorizontal: 25,
            backgroundColor: 'white',
            elevation: 3,
            borderRadius: 20,
            marginTop: 12,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 15,
                  marginRight: 15,
                  borderWidth: 1,
                  borderColor: '#219653',
                  borderRadius: 20,
                }}>
                <Text
                  style={[
                    myStyle.textBold,
                    {color: '#219653', fontSize: 12, textAlign: 'center'},
                  ]}>
                  {dataItem.item.invoice_status}{' '}
                </Text>
              </View>

              <View>
                <Text style={[myStyle.textNormal, {fontSize: 14}]}>
                  {dataItem.item.invoice_number}{' '}
                </Text>
                <Text style={[myStyle.textNormal, {fontSize: 14}]}>
                  {dataItem.item.invoice_date}{' '}
                </Text>
              </View>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={[myStyle.textNormal, {fontSize: 14}]}>
                {'Rs'} {dataItem.item.invoice_amount}{' '}
              </Text>
              <Image
                source={require('../../assets/next_button.png')}
                style={{height: 20, width: 20, resizeMode: 'contain'}}
              />
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 20,
              borderTopWidth: 1,
              borderTopColor: 'lightgray',
            }}>
            <TouchableOpacity
              onPress={captureAndShareScreenshot}
              style={{flex: 1, alignItems: 'center', paddingVertical: 8}}>
              <Text style={[myStyle.textNormal, {fontSize: 14}]}>
                {'Share'}{' '}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onDownload}
              style={{
                flex: 1,
                borderLeftWidth: 1,
                borderColor: 'lightgray',
                alignItems: 'center',
                paddingVertical: 8,
              }}>
              <Text style={[myStyle.textNormal, {fontSize: 14}]}>
                {'Download'}{' '}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={{backgroundColor: Colors.backgroundColor, flex: 1}}>
        {/* header */}
        <FeeScreenHeader
          onBack={onBack}
          student_profile={{uri: students_details.profile_pic}}
          student_name={students_details.student_name}
          school_name={students_details.school_name}
          school_address={students_details.school_address}
          onFeeStructure={onFeeStructure}
        />

        <FlatList
          contentContainerStyle={{paddingBottom: 80}}
          data={invoiceList}
          renderItem={renderItem}
          keyExtractor={(item, index) => 'key' + index}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {isLoading ? <Loader /> : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColor,
  },
});

const mapDispatchToProps = dispatch => {
  return bindActionCreators(
    {
      hitGetFeeReceiptApi: param => hitGetFeeReceiptApi(param),
      setFeeReceiptDetailList: list => setFeeReceiptDetailList(list),
    },
    dispatch,
  );
};

export default connect(null, mapDispatchToProps)(React.memo(InvoiceListScreen));
