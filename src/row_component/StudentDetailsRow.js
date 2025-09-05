import React from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import Colors from '../common/Colors';
import { debugLog } from '../common/Constants';
import { myStyle } from '../common/myStyle';
import { getInitials } from '../common/CommonFunction';

const StudentDetailsRow = ({
  classname,
  profile_pic,
  student_name,
  school_name,
  section,
  onPress,
}) => {
  return (
    <TouchableOpacity
      // onPress={() => props.onStudentDetails(props.data_row)}
      onPress={onPress}
      style={[styles.container, myStyle.myshadow]}>
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
      {!profile_pic ? (
          <ImageBackground
            imageStyle={{ borderRadius: 17 }}
            style={{
              height: 72,
              width: 72,
              marginLeft: 5,
              borderWidth: 0.6,
              borderRadius: 50,
              borderColor: 'grey',
              overflow: 'hidden', // to respect borderRadius
              justifyContent: 'center',
              alignItems: 'center'
            }}
            source={
              profile_pic
                ? { uri: profile_pic }
                : require('../../assets/no_profile_profile.webp')
            }
          />
        ) : (
          <View
            style={{
              height: 72,
              width: 72,
              marginLeft: 5,
              borderWidth: 0.6,
              borderRadius: 50,
              borderColor: 'grey',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#E0E0E0' // optional background
            }}
          >
            <Text
              style={{
                fontSize: 28,
                color: 'grey',
                fontWeight: 'bold',
                textAlign: 'center'
              }}
            >
              {getInitials(student_name)}
            </Text>
          </View>
        )}

      </View>
      <View
        style={{
          flexDirection: 'row',
          flex: 1,
          paddingHorizontal: 20,
          paddingTop: 10,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={{}}>
          <Text style={[myStyle.textBold, { fontSize: 16 }]}>{student_name}</Text>
          <Text style={[myStyle.textNormal, { fontSize: 12, marginTop: 4 }]}>
            {school_name}
          </Text>

          <View
            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
            <Text
              style={[
                myStyle.textNormal,
                { color: Colors.grayColor, fontSize: 12 },
              ]}>
              {'Class ' + classname + '' + section}
            </Text>
            <View
              style={{
                height: 7,
                width: 7,
                borderRadius: 100,
                // backgroundColor:
                // ion_status == 'In Bus'
                //     ? Colors.greenColor
                //     : Colors.blue,
                marginLeft: 25,
              }}
            />
            <Text
              style={[
                myStyle.textNormal,
                { color: Colors.grayColor, fontSize: 12, marginLeft: 10 },
              ]}>
              {/* {props.data_row.location_status} */}
            </Text>
          </View>
        </View>
        <TouchableOpacity>
          <Image
            style={{ height: 15, width: 15, resizeMode: 'contain' }}
            source={require('../../assets/next_button.png')}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    // height: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 12,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginTop: 15,
    paddingVertical: 10,
    elevation: 3,
  },
});

export default StudentDetailsRow;
