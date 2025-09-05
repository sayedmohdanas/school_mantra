import React, {useState} from 'react';
import {
  View,
  Button,
  Platform,
  TouchableHighlight,
  Text,
  Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Colors from '../common/Colors';
import {myStyle} from '../common/myStyle';
import {convertDate} from '../common/CommonFunction';

const MyDateTimePicker = ({get_date, title, date_time}) => {
  const [date, setDate] = useState(new Date(date_time));
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
    get_date(selectedDate);
  };

  const showDatepicker = () => {
    setShowPicker(true);
  };

  return (
    <>
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
      <Text style={[myStyle.textBold, {fontSize: 14, paddingVertical: 6}]}>
        {title}
      </Text>
      <TouchableHighlight
        underlayColor={'none'}
        onPress={showDatepicker}
        style={{
          borderRadius: 10,
          height: 50,
          backgroundColor: Colors.whiteText,
          borderWidth: 1,
          width: '100%',
          borderColor: Colors.grayColor,
        }}>
        <View style={{flex: 1, flexDirection: 'row', marginHorizontal: 10}}>
          <View style={{flex: 1, justifyContent: 'center'}}>
            <Text
              style={[myStyle.textBold, {fontSize: 14, paddingVertical: 6}]}>
              {convertDate(date)}
            </Text>
          </View>
          <View style={{justifyContent: 'center'}}>
            <Image
              source={require('../../assets/calendar.png')}
              style={{height: 20, width: 20}}
              resizeMode={'contain'}
            />
          </View>
        </View>
      </TouchableHighlight>
    </>
  );
};

export default MyDateTimePicker;
