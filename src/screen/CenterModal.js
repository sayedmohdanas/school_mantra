import React from 'react';
import { View, Modal, Text, TouchableOpacity } from 'react-native';
import Colors from '../common/Colors';

const CenterModal = ({ isVisible, closeModal, title, description,time,date }) => {
  return (
    <Modal
    transparent={true}
    animationType="slide"
    visible={isVisible}
  >
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <View style={{ width: 300, backgroundColor: 'white', padding: 20, borderRadius: 10 }}>
        {/* Header Section */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',paddingBottom:15, }}>
          <Text style={{ fontSize: 16,fontWeight:"700",color:Colors.textDarkColor }}>{title}<Text style={{ fontSize: 11,fontWeight:"700",color:"rgba(0,0,0,0.8)" }}>{" ("+time+") "}</Text></Text>
          <TouchableOpacity onPress={closeModal}>
            <Text style={{ fontSize: 20,color:Colors.textDarkColor }}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Description Section */}
        <View>
          <Text style={{fontSize:14,color:Colors.textColor}}>{description}</Text>
        </View>
      </View>
    </View>
  </Modal>
  );
};

export default CenterModal;
