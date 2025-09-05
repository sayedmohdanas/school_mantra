import React, { Component } from 'react';
import { Text, View, TouchableOpacity, LayoutAnimation } from 'react-native';
import { myStyle } from '../../common/myStyle';
import Colors from '../../common/Colors';

class CustomMoreText extends Component {
  constructor() {
    super();
    this.state = {
      isExpanded: false,
    };
  }

  toggleReadMore = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    this.setState((prevState) => ({
      isExpanded: !prevState.isExpanded,
    }));
  };

  render() {
    const { isExpanded } = this.state;
    const { text, numberOfLines = 3 } = this.props;
    return (
      <View>
        <Text style={{ fontSize: 12, paddingVertical: 2,color:Colors.textColor }} numberOfLines={isExpanded ? undefined : numberOfLines}>
          {text}
        </Text>
        {!isExpanded && (
          <TouchableOpacity onPress={this.toggleReadMore}>
            <Text style={[myStyle.textNormal, { color: 'blue', fontSize: 12 }]}>Read more</Text>
          </TouchableOpacity>
        )}
        {isExpanded && (
          <TouchableOpacity onPress={this.toggleReadMore}>
            <Text style={[myStyle.textNormal, { color: 'blue', fontSize: 12 }]}>Read less</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }
}

export default CustomMoreText;
