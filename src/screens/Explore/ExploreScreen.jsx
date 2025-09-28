import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../../state/explore/exploreSlice';

export default function ExploreScreen(){
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(s => s.explore || {items:[],status:'idle',error:null});

  useEffect(()=>{
    if(status === 'idle'){
      dispatch(fetchPosts());
    }
  },[status, dispatch]);

  if(status === 'loading'){
    return (<View style={styles.center}><ActivityIndicator size="large"/></View>);
  }
  if(status === 'failed'){
    return (<View style={styles.center}><Text style={{color:'#B00020'}}>Помилка: {error}</Text></View>);
  }
  return (
    <FlatList
      data={items}
      keyExtractor={(i)=>String(i.id)}
      renderItem={({item}) => (
        <View style={styles.card}>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.body} numberOfLines={3}>{item.body}</Text>
        </View>
      )}
      contentContainerStyle={{ padding: 12 }}
    />
  );
}

const styles=StyleSheet.create({
  center:{flex:1,alignItems:'center',justifyContent:'center'},
  card:{borderWidth:1,borderColor:'#e5e5e5',borderRadius:12,padding:12,marginVertical:8,backgroundColor:'#fff'},
  title:{fontSize:16,fontWeight:'700',marginBottom:6,color:'#111'},
  body:{color:'#666'}
});
