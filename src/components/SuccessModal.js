import React from 'react';
import { View, Text, Modal, StyleSheet,TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // You can choose an appropriate icon library
import Colors from '../common/Colors';
import Font from '../common/Font';

const SuccessModal = ({ visible, onClose,onContinue }) => {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.modalContent}>
          <Icon name="check-circle" size={90} color="#4CAF50" />
          <Text style={styles.title}>Payment Successful</Text>
          <Text style={styles.message}>Your payment has been successfully processed</Text>
          <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',    
    borderRadius: 10,
    alignItems: 'center',
    justifyContent:"center",
    height:300,
    paddingHorizontal:10
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
    color:Colors.textDarkColor
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    color:Colors.textDarkColor,    
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 50,
    paddingVertical:13,
    width:"100%",
    borderRadius: 5,
    marginTop:30,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SuccessModal;
