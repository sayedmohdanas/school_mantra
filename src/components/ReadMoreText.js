import React, { useState } from 'react';
import { Text, TouchableOpacity } from 'react-native';
const ReadMoreText = ({ text, maxLines = 1 }) => {
    const [isExpanded, setIsExpanded] = useState(false);
  
    // Split the text into lines and keep only the first 'maxLines' lines if not expanded.
    const lines = isExpanded ? text.split('\n') : text.split('\n').slice(0, maxLines);
  
    return (
      <>
        {lines.map((line, index) => (
          <Text key={index}>{line}</Text>
        ))}
        {!isExpanded && text.split('\n').length > maxLines && (
          <TouchableOpacity onPress={() => setIsExpanded(true)}>
            <Text>Read More</Text>
          </TouchableOpacity>
        )}
      </>
    );
  };
  
  export default ReadMoreText;
  