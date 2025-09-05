import React, { Component } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";
import Colors from "../../common/Colors";

class QuizTimer extends Component {
    constructor() {
        super();
        this.state = {
            
            time: {
                "h": 0,
                "m": 0,
                "s": 0,

            },
            seconds: 1800,
            total_time: {
                "h": 0,
                "m": 0,
                "s": 0
            },
            progressIterval: 0,
            progress: 0
        };

        this.timer = 0;
        this.startTimer = this.startTimer.bind(this);
        this.countDown = this.countDown.bind(this);
    }

    getTotalTime(secs) {
        let hours = Math.floor(secs / (60 * 60));

        let divisor_for_minutes = secs % (60 * 60);
        let minutes = Math.floor(divisor_for_minutes / 60);

        let divisor_for_seconds = divisor_for_minutes % 60;
        let seconds = Math.ceil(divisor_for_seconds);

        let obj = {
            "h": hours,
            "m": minutes,
            "s": seconds,
        };
        console.log(100 / minutes);
        this.setState({ total_time: obj, progressIterval: 100 / minutes })


    }


    secondsToTime(secs) {
        let hours = Math.floor(secs / (60 * 60));

        let divisor_for_minutes = secs % (60 * 60);
        let minutes = Math.floor(divisor_for_minutes / 60);

        let divisor_for_seconds = divisor_for_minutes % 60;
        let seconds = Math.ceil(divisor_for_seconds);

        let obj = {
            "h": hours,
            "m": minutes,
            "s": seconds,
        };


        console.log(obj);
        if (this.state.time.s == 0) {
            this.setState({ progress: this.state.progress + this.state.progressIterval, })
        }

        return obj;
    }


    startTimer() {
        if (this.timer == 0 && this.state.seconds > 0) {
            this.timer = setInterval(this.countDown, 1000);
        }
    }

    countDown() {
        let seconds = this.state.seconds - 1;
        this.setState({
            time: this.secondsToTime(seconds),
            seconds: seconds,
        });

        if (seconds == 0) {
            clearInterval(this.timer);
        }
    }
    
    componentDidMount() {
        this.getTotalTime(this.state.seconds)
        let timeLeftVar = this.secondsToTime(this.state.seconds);
        this.setState({ time: timeLeftVar });
    }


    render() {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >

                <Button title='Start' onPress={() => this.startTimer()} />


                <View style={styles.container}>

                    <View
                        style={[
                            // styles.inner, { width: this.state.time.m * 3.3 == 99 ? `${this.state.time.m * 3.3 + 1}%` : `${this.state.time.m * 3.3}%` },
                            styles.inner, { width: `${this.state.progress}%` }
                        ]}
                    />
                    <Text style={styles.label}>
                        {this.state.time.m} {' : '} {this.state.time.s}
                        {' / '}
                        {this.state.total_time.m} {'min'}
                    </Text>
                    <Image
                        style={{ height: 22, width: 22, resizeMode: 'contain', tintColor: "blue", right: 10, position: 'absolute' }}
                        source={require('../../../assets/timer.png')}
                    />
                </View>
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

export default QuizTimer