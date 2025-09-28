import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors } from '@/state/theme/ThemeContext';
export default React.memo(function PostCard({ title, body }){
  const colors = useThemeColors();
  return (<View style={[styles.card,{borderColor:colors.border,backgroundColor:colors.card}]}>
    <Text style={[styles.title,{color:colors.text}]} numberOfLines={2}>{title}</Text>
    <Text style={styles.body} numberOfLines={3}>{body}</Text>
  </View>);
});
const styles=StyleSheet.create({card:{borderWidth:1,borderRadius:12,padding:12,margin:12},title:{fontSize:16,fontWeight:'700',marginBottom:6},body:{color:'#666'}});
