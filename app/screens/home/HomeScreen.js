import { View, Text, TouchableOpacity, Button } from 'react-native';
import { BellIcon } from 'react-native-heroicons/solid';
import MyPieChart from '../../../components/chart';

const HomeScreen = () => {
  return (
    <View className='flex-1 relative'>
        <View className='bg-primary py-6 px-5 flex flex-row justify-between'>
            <Text className='text-white font-medium text-xl'>Scent Home</Text>
            <TouchableOpacity>
                <BellIcon color='white' width='20' height='20' />
            </TouchableOpacity>
        </View>
        <View className='absolute w-[400px] h-[400px] bg-red rounded-full'></View>
        <View className="flex-1 bg-white px-4 py-6 items-center justify-center">
            <View>
                <Text className="text-2xl font-bold text-blue-600 mb-4 text-center">
                    Xin chào, Binh 👋
                </Text>

                <TouchableOpacity className="bg-blue-500 p-4 rounded-xl">
                    <Text className="text-white text-center font-semibold">
                        Thông tin trang Dashboard 123
                    </Text>
                </TouchableOpacity>
            </View>

            <MyPieChart />
        </View>
    </View>
  );
}

export default HomeScreen