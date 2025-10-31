import React from 'react';
import { TextInput, View} from "react-native";
import { FontAwesome } from '@expo/vector-icons';

interface Props {
    placeholder: string;
    onPress?: () => void;
    value: string;
    onChangeText: (text:string) => void;
}

const SearchBar = ({placeholder,onPress,value,onChangeText}: Props) => {
    return (
        <View className="mt-5 justify-start w-full mb-5">
            <View className="flex-row bg-light-300 rounded-full py-5 justify-start">
                <FontAwesome name="search" size={15} color="black" className="ml-3"/>
                <TextInput
                    placeholder={placeholder}
                    value={value}
                    onPress={onPress}
                    onChangeText={onChangeText}
                    placeholderTextColor="#000000"
                    className=" ml-2"
                />
            </View>
        </View>
    );
}

export default SearchBar;