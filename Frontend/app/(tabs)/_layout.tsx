import React from "react";
import {Tabs} from "expo-router";
import { View, Text, ImageBackground } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const IconWithBackground = ({ focused, iconName, title }: any) => {
    return (
        <View className="justify-center items-center">
            {focused ? (
                <ImageBackground
                    source={require("../../assets/const/abstract-textured-backgound.jpg")}
                    className="justify-center items-center w-[90px] h-[55px] rounded-full overflow-hidden mt-6 mb-2"
                >
                    <FontAwesome name={iconName} size={24} color="#151312" />
                    <Text className="ml-1 text-[#151312] font-bold">{title}</Text>
                </ImageBackground>
            ) : (
                <FontAwesome name={iconName} size={24} color="#A8B5DB" />
            )}
        </View>
    );
};

const Layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: "100%",
                    height: "100%",
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                tabBarStyle:{
                    backgroundColor: '#0f0D23',
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor:'#0f0D23'
                }
            }}
            >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused}) => (
                        <IconWithBackground focused={focused} iconName="home" title = "Home" />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <IconWithBackground focused={focused}  iconName="search" title = "Search" />
                    ),
                }}
            />
            <Tabs.Screen
                name="saved"
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <IconWithBackground focused={focused}  iconName="bookmark" title = "Saved" />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <IconWithBackground focused={focused} iconName="user" title = "Profile" />
                    ),
                }}
            />
        </Tabs>
    );
}


export default Layout;