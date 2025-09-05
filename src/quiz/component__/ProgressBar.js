import React, { Component } from 'react';
import { StyleSheet, View, Animated, Image } from 'react-native';
import Colors from '../../common/Colors';

 class ProgressBar extends Component {
    constructor(props) {
        super(props);
        this.state = {
            progressStatus: 0,
          
        }
    
        this.sec = 0
    }


    anim = new Animated.Value(0);
    componentDidMount() {


        this.onAnimate();
        let interval = setInterval(() => {
            if (this.sec < 30) {
                this.sec = this.sec + 1
            } else {
                clearInterval(interval)
            }
        }, 1000);

    }
    onAnimate = () => {
        this.anim.addListener(({ value }) => {
            this.setState({ progressStatus: parseInt(value, 10) });
        });
        Animated.timing(this.anim, {
            toValue: 100,
            duration: 50000,
            useNativeDriver: true
        }).start();
    }
    render() {
        return (
            <View style={styles.container}>
                <Animated.View
                    style={[
                        styles.inner, { width: this.sec * 3.3 == 99 ? `${this.sec * 3.3 + 1}%` : `${this.sec * 3.3}%` },
                    ]}
                />
                <Animated.Text style={styles.label}>
                    {this.sec + ':00'}
                </Animated.Text>
                <Image
                    style={{ height: 22, width: 22, resizeMode: 'contain', tintColor: "blue", right: 10, position: 'absolute' }}
                    source={require('../../../assets/timer.png')}
                />
            </View>
        );
    }
}
const styles = StyleSheet.create({
    container: {
        width: "95%",
        height: 40,
        padding: 3,
        borderColor: Colors.blue,
        borderWidth: 3,
        borderRadius: 30,
        justifyContent: "center",
        marginTop: 10,
        alignSelf: 'center'
    },
    inner: {
        width: "100%",
        height: 30,
        borderRadius: 15,
        backgroundColor: "#4ECEAF",
        paddingHorizontal: 5
    },
    label: {
        fontSize: 20,
        color: "black",
        position: "absolute",
        zIndex: 1,
        marginLeft: 10
        // alignSelf: "center",
    }
});

export default ProgressBar