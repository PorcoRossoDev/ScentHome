import React from "react";
import {Dimensions, View, Text} from 'react-native';
import { PieChart } from 'react-native-gifted-charts';

const screenWidth = Dimensions.get('window').width;
const data = [
  { value: 30, label: 'Apple', color: '#FF6384' },
  { value: 20, label: 'Banana', color: '#36A2EB' },
  { value: 50, label: 'Cherry', color: '#FFCE56' },
];

const MyPieChart = () => {
  return (
    <View style={{ alignItems: 'center', marginTop: 50 }}>
      <PieChart
        data={data}
        radius={screenWidth / 2.5}
        innerRadius={screenWidth / 3}
        textColor="#fff"
        fontSize={16}
        donut={false}
        showText
        showValuesAsLabels
        valueSuffix="%"
        valueTextStyle={{ fontWeight: 'bold' }}
      />
      <Text style={{ marginTop: 20, fontSize: 18 }}>Biểu đồ tròn mẫu</Text>
    </View>
  );
};

export default MyPieChart;