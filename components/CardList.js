import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TextInput, Platform } from 'react-native';
import CardItem from './CardItem.js';
import cards from '../data/cards.json';

export function CardList() {
  const [searchText, setSearchText] = useState('');

  const filteredCards = cards.filter(card =>
    card.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
      url={item.url}
    />
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Rechercher une carte..."
        value={searchText}
        onChangeText={setSearchText}
        placeholderTextColor="#999"
      />
      <FlatList
        data={filteredCards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // clean white background
  },
  searchBar: {
    height: 50,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#f2f2f7',
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2, // for Android shadow
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
