import { ActivityIndicator, Image, Platform, StyleSheet, Text, View, } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Header from '../../components/Header';
import { convert_date_reciept, UpperCase } from '../../common/CommonFunction';
import Colors from '../../common/Colors';
import { captureRef } from 'react-native-view-shot';
import Share from 'react-native-share';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

import { useRoute } from '@react-navigation/native';
import Constants, { API_BASE_URL, monthNamesShort } from '../../common/Constants';
import { ColorSpace } from 'react-native-reanimated';
import { useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '../../common/metriecs';

const FeeReciept = () => {

    const navigation = useNavigation()
    const [loading, setLoading] = useState(true)


    const [schoolData, setSchoolData] = useState(null);
    const [schooleDetails, setSchooleDetails] = useState()
    // const API_BASE_URL = 'http://35.159.9.64:5500/v1/'
    const students_details = useSelector(state => state.indexReducer.students_details);

    async function get_school_data() {
        let headersList = {
            Accept: "*/*",
            "User-Agent": "Thunder Client (https://www.thunderclient.com)",
            "Content-Type": "application/json",
        };


        let bodyContent = JSON.stringify({
            session_data: {
                db_name: students_details?.db_name.split(".")[0],
                session: students_details?.session_resp[0]?.session_year,
            },
        });

        console.log('body content==>', bodyContent)

        let response = await fetch(
            Constants.API_NODE_URL + "get-st-school-details",
            {
                method: "POST",
                body: bodyContent,
                headers: headersList,
            }
        )
            .finally(() => {

            });
        let data = await response.json();



        setSchooleDetails(data?.school_details)

        console.log('schooleDetails==>', data?.school_details)
        setLoading(false)
    }

    useEffect(() => {
        get_school_data()
    }, [])
    const route = useRoute();
    const { rct_id, schoolName, schoolAddress } = route.params;
    console.log("rct_id", rct_id);



    const [receiptDetails, setReceiptDetails] = useState([]);



    const getReceiptDetails = async () => {
        const hit = `${API_BASE_URL}get-recipt-details`;

        const requestData = {
            t_id: rct_id,
            session_data: {
                db_name: students_details?.db_name.split(".")[0],
            }
        };

        try {
            const response = await axios.post(hit, requestData);

            if (response.data.status === 1) {
                console.log('response.data.result', response.data.result);

                setReceiptDetails(response.data.result);
                setLoading(false)
            }

        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        getReceiptDetails()
    }, [])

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
    }, []);

    const schoolImageUri =
        schoolData?.db_name && schoolData?.logo_name
            ? `http://schoolmantra.in:5500/v1/files/Schools/sps5/${schoolData?.logo_name}`
            : null;



    const receiptContentRef = useRef();


    // Function to capture and share the screenshot
    // const captureAndShareScreenshot = async () => {
    //     try {
    //         const uri = await captureRef(receiptContentRef, {
    //             format: 'png',
    //             quality: 0.8,
    //         });

    //         await Share.open({
    //             url: uri,
    //             title: 'Fee Receipt',
    //             message: 'Here is your fee receipt.',
    //         });
    //     } catch (error) {
    //         console.error('Error capturing screenshot:', error);
    //     }
    // };
    const captureAndShareScreenshot = async () => {
        try {
            // Small delay to ensure everything is rendered
            setTimeout(async () => {
                const uri = await captureRef(receiptContentRef, {
                    format: 'png',
                    quality: 0.8,
                });

                await Share.open({
                    url: Platform.OS === 'android' ? `file://${uri}` : uri,
                    title: 'Fee Receipt',
                    message: 'Here is your fee receipt.',
                });
            }, 500); // half second delay
        } catch (error) {
            console.error('Error capturing screenshot:', error);
        }
    };



    if (loading || !schooleDetails) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
                <ActivityIndicator size="large" color="blue" />
                <Text style={{ marginTop: 10, fontSize: 16, color: 'black' }}>Loading...</Text>
            </View>
        );
    }

    const sortedData = receiptDetails[0]?.result?.sort((a, b) => {
        // Check if `fee_head_name` contains a `~`
        const hasTildeA = a.fee_head_name.includes("~");
        const hasTildeB = b.fee_head_name.includes("~");

        if (hasTildeA && hasTildeB) {
            // Sort by the number after `~` if both have it
            const numA = parseInt(a.fee_head_name.split("~")[1], 10);
            const numB = parseInt(b.fee_head_name.split("~")[1], 10);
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
    // console.log('llllllllllllllllllllllllllllllllll', receiptDetails[0]?.installments);

    return (
        <>
            <View style={{ backgroundColor: '#F8F8F8' }}>
                <Header
                    onPressBack={() => {
                        navigation.goBack();
                    }}
                    title={UpperCase("Fee Reciept")}
                    style={{
                        // elevation: 4,
                        // borderBottomLeftRadius: 20,
                        // borderBottomRightRadius: 20,
                        backgroundColor: Colors.whiteText,
                        paddingVertical: responsiveHeight(12),
                        paddingHorizontal: 15,
                    }}
                    fun={true}
                    onFunPress={() => {
                        captureAndShareScreenshot()
                    }}
                />
            </View>
            <View ref={receiptContentRef}
                collapsable={false}

                style={{ backgroundColor: '#F8F8F8', flex: 1 }}>

                <View style={{
                    // height: '24%',
                    // backgroundColor: 'white',
                    alignItems: 'center',
                    marginHorizontal: 10,
                    // marginTop: 8,
                    padding: 10,
                    borderRadius: 10,
                    // borderWidth: 0.8,
                    // borderStyle: 'dotted'
                }}>
                    <View style={{
                        flexDirection: 'row',
                        marginTop: 10,
                        // backgroundColor:'grey',
                    }}>
                        <View style={{
                            height: 60,
                            width: 60,
                            borderRadius: 40,
                            // backgroundColor: 'red',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            {schoolImageUri ? (
                                <Image source={{ uri: schoolImageUri }} style={styles.logo} />
                            ) : (
                                <View style={styles.placeholderLogo} />
                            )}
                            {/* <Image
                                style={[{ height: 70, width: 70, resizeMode: 'contain' },]}
                                source={{
                                    uri:
                                        Constants.API_NODE_URL +
                                        "files/Schools/" +
                                        students_details?.db_name?.split(".")[0] +
                                        "/" +
                                        schooleDetails[0]?.logo_name
                                }}
                            /> */}
                        </View>

                        <View style={{ marginLeft: 14, width: '80%' }}>
                            <Text style={{ fontSize: responsiveFontSize(18), color: 'black', fontWeight: '700' }}>{schoolName}</Text>
                            {/* <Text style={{ fontSize: responsiveFontSize(11), color: 'grey' }}>{schoolAddress}</Text> */}
                            <Text
                                style={{ fontSize: responsiveFontSize(12), color: 'grey' }}
                                numberOfLines={1}        // show only 1 line
                                ellipsizeMode="tail"     // cut text at end with "..."
                            >
                                {schoolAddress}
                            </Text>
                            <Text style={{ fontSize: responsiveFontSize(12), color: 'grey' }}>{schooleDetails[0]?.phone} | {schooleDetails[0]?.email}</Text>


                        </View>
                    </View>
                </View>


                <View style={{ borderBottomWidth: 1, borderStyle: 'dotted', marginHorizontal: 16, borderColor: 'grey', marginVertical: 5 }}>
                </View>


                <View style={{ flex: 1, backgroundColor: '#F8F8F8' }} >

                    <View style={styles.receiptContainer}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <ReceiptRow label="RC No:" value={receiptDetails[0]?.rct_id} />
                            {/* <ReceiptRow label="Date:" value={new Date(receiptDetails[0]?.txn_date).toLocaleDateString() || 'N/A'} /> */}
                            <ReceiptRow
                                label="Date:"
                                value={
                                    receiptDetails[0]?.txn_date
                                        ? new Date(receiptDetails[0]?.txn_date).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "2-digit",
                                        }).replace(/ /g, "-") // replace spaces with dashes
                                        : "N/A"
                                }
                            />

                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <ReceiptRow label="Reg/Sr:" value={`${receiptDetails[0]?.st_id}/${receiptDetails[0]?.scholar_no}` || 'N/A'} />

                            <ReceiptRow label="Class:" value={`${receiptDetails[0]?.class_name || 'N/A'}/${receiptDetails[0]?.section_name || 'N/A'}`} />
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            {/* <ReceiptRow label="Father:" value={receiptDetails[0]?.father_name || 'N/A'} /> */}
                            <ReceiptIntallmentRow
                                label="Installments:"
                                value={
                                    receiptDetails[0]?.installments
                                        ? receiptDetails[0]?.installments

                                        : 'N/A'
                                }
                                value2={receiptDetails[0]?.installment_months
                                    ? receiptDetails[0]?.installment_months
                                        .split(",")
                                        .map(num => monthNamesShort[Number(num) - 1])
                                        .join(", ")
                                    : 'N/A'}
                            />
                            <ReceiptRow label="Name:" value={receiptDetails[0]?.name || 'N/A'} />
                        </View>
                    </View>


                    <View style={styles.particularsContainer}>
                        <View style={styles.particularsHeader}>
                            <Text style={styles.headerText}>#</Text>
                            <Text style={styles.headerText3}>Particulars</Text>
                            <Text style={styles.headerText2}>Amount</Text>
                        </View>
                        {
                            sortedData?.map((item, index) => {
                                console.log(item);

                                return (
                                    <ReceiptParticularRow
                                        serialNo={index + 1}
                                        particulars={item.fee_head_name?.split("~")?.[0]}
                                        exemption={item?.exemption}
                                        amount={'₹' + item.amount.toFixed(2)}
                                    />
                                )
                            })
                        }
                    </View>

                    <View style={{}}>
                        {/* Calculate Total Fare */}
                        <Totalrow
                            label="Total Fee"
                            value={'₹' + receiptDetails[0]?.result.reduce((total, item) => total + item.amount, 0).toFixed(2)}
                        />

                        {receiptDetails[0]?.rebate > 0 && (
                            <Totalrow label="(-) Rebate" value={'₹' + receiptDetails[0]?.rebate} />
                        )}

                        {/* Show Total Balance only if it's greater than 0 */}
                        {receiptDetails[0]?.exemption_amt > 0 && (
                            <Totalrow label="Exemption" value={'₹' + receiptDetails[0]?.exemption_amt} />
                        )}
                        {receiptDetails[0]?.balance > 0 && (
                            <Totalrow label="Balance" value={'₹' + receiptDetails[0]?.balance} />
                        )}

                        {/* Calculate Total (assuming it's the same as Total Fare for now) */}
                        <Totalrow
                            label="Total Paid"
                            // value={'₹' + receiptDetails[0]?.result.reduce((total, item) => total + item.amount, 0).toFixed(2)}
                            value={'₹' + receiptDetails[0]?.paid_amt}
                        />
                    </View>




                    <View
                        style={{
                            height: 40,
                            backgroundColor: '#E8E8E8',
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            flexDirection: 'row',
                            justifyContent: 'space-between', // put space between items
                            alignItems: 'center',
                            paddingHorizontal: responsiveWidth(16), // increased padding
                            borderTopWidth: 1,
                            borderBottomWidth: 1,
                            borderColor: '#ccc'
                        }}
                    >
                        {/* <Text style={{ color: 'black', fontSize: responsiveFontSize(10) }}>{schooleDetails[0]?.phone}</Text>
                        <Text style={{ color: 'black', fontSize: responsiveFontSize(10) }}>{schooleDetails[0]?.email}</Text> */}
                        <Text style={{ color: 'black', fontSize: responsiveFontSize(10) }}>© School Mantra </Text>
                        <Text style={{ color: 'black', fontSize: responsiveFontSize(10) }}> {students_details?.session_resp[0]?.session_year}</Text>
                        <Text style={{ color: 'black', fontSize: responsiveFontSize(10) }}>{convert_date_reciept(new Date())}</Text>
                    </View>

                </View>
            </View>
        </>
    )
}

const ReceiptRow = ({ label, value }) => {
    return (
        <View style={styles.rowContainer}>
            <Text style={styles.label}>{label + '  '}</Text>
            <Text style={styles.value}>{value + ' '}</Text>
        </View>
    );
};

const ReceiptIntallmentRow = ({ label, value, value2 }) => {
    return (
        <View style={styles.rowContainer}>
            <Text style={styles.label}>{label + '  '}</Text>
            <View style={{}}>

                <Text style={styles.value}>{value + ' '}</Text>
                <Text style={styles.value}>{value2 + ' '}</Text>
            </View>
        </View>
    );
};

const Totalrow = ({ label, value }) => {
    return (
        <View style={{
            height: 30, marginHorizontal: 10,
        }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                // backgroundColor: 'red',
                width: '50%',
                alignSelf: 'flex-end',
                height: 30,
                borderBottomWidth: 1,
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: '#ccc'

            }}>
                <Text style={styles.key}>{label + '  '}</Text>?S?
                <Text style={styles.value2}>{value + '  '}</Text>
            </View>
        </View>
    )
}


// Reusable ReceiptParticularRow Component (3 Fields)
const ReceiptParticularRow = ({ serialNo, particulars, amount, exemption }) => {
    return (
        <View style={styles.particularRow}>
            <Text style={styles.serialNo}>{serialNo}</Text>
            {/* <Text style={styles.particulars}>{particulars}{" ~ "}{exemption + '%'}</Text> */}
            <Text style={styles.particulars}>
                {particulars}
                {Number(exemption) > 0 ? ` ~ ${exemption}%` : ""}
            </Text>
            <Text style={styles.amount}>{amount}</Text>
        </View>
    );
};

export default FeeReciept

const styles = StyleSheet.create({

    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        paddingVertical: 3,
        // borderBottomWidth: 1,
        borderColor: '#ccc',
        // borderStyle: "dotted",,
        // backgroundColor:'red',
        flex: 1

    },
    receiptContainer: {
        // backgroundColor: 'white',
        marginHorizontal: 15,
        marginVertical: 5,
        // padding: 15,
        borderRadius: 10,
        // borderWidth: 0.8,
        // borderStyle: "dotted"

    },
    label: {
        fontSize: 14,
        color: 'black',
        fontWeight: '600',
        textAlign: 'flex-start',
    },
    value: {
        fontSize: 14,
        color: 'grey',
        textAlign: 'flex-start',
        // backgroundColor:'red'
    },
    // Particulars Section
    particularsContainer: {
        // margin: 10,
        // padding: 10,
        // borderRadius: 10,
        // backgroundColor:'red',
        borderBottomWidth: 1,
        borderColor: '#ccc',
        borderWidth: 1,
        // elevation:10,
        marginHorizontal: 10,
        marginTop: 8
    },
    particularsHeader: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        // borderTopWidth: 1,
        borderColor: '#ccc',
        paddingVertical: 8,
        backgroundColor: '#E8E8E8'
        // borderStyle: 'dashed',
    },
    headerText: {
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'flex-start',
        color: 'black',
        flex: 1,
        marginLeft: 2,
        // backgroundColor:"blue",
    },
    headerText3: {
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'flex-start',
        color: 'black',
        flex: 6,
        // backgroundColor:'green'
    },
    headerText2: {
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'right',
        color: 'black',
        flex: 6,
        // backgroundColor:'red',
        marginRight: 10
    },

    particularRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        borderBottomWidth: 0.8,
        borderColor: '#ddd',

    },

    serialNo: {
        textAlign: 'flex-start',
        fontSize: 14,
        color: 'black',
        flex: 1, // Matches header,
        // backgroundColor:'red',
        marginLeft: 7
    },

    particulars: {
        textAlign: 'flex-start',
        fontSize: 14,
        color: 'black',
        flex: 6, // Double width for particulars,
        // backgroundColor:'green'
    },

    amount: {
        textAlign: 'right',
        fontSize: 14,
        color: 'black',
        flex: 6, // Matches header
        marginRight: 10

    },
    key: {
        color: 'black',
        flex: 1,
        textAlign: "right",
        fontWeight: '800'
        // backgroundColor: 'green'
    },
    value2: {
        color: 'black',
        flex: 1,
        textAlign: "right",
    },
    placeholderLogo: {
        width: responsiveWidth(70),
        height: responsiveWidth(70),
        backgroundColor: '#ccc',
        marginTop: responsiveHeight(20),

        borderRadius: responsiveHeight(10),
    },
    logo: {
        width: responsiveWidth(70),
        marginTop: responsiveHeight(20),
        height: responsiveWidth(70),
        resizeMode: 'contain',
        borderRadius: responsiveHeight(10),
        backgroundColor: '#f0f0f0',
    },

})