import React, { useState, useEffect } from 'react';
import {
    FlatList,
    StatusBar,
    Text,
    TextInput,
    View,
    Image,
    StyleSheet
} from 'react-native';

const App = () => {
    const [originalData, setOriginalData] = useState([]);
    const [myData, setMyData] = useState([]);

    useEffect(() => {
        const myUrl = "https://onlinemoviewebservice-dh8e.onrender.com/movies";

        fetch(myUrl)
            .then((response) => response.json())
            .then((json) => {
                setOriginalData(json);
                setMyData(json);
            })
            .catch((error) => console.error(error));
    }, []);

    // Filter by movie title (case-insensitive)
    const filterData = (text) => {
        if (text !== '') {
            const filtered = originalData.filter((item) =>
                item.title.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(filtered);
        } else {
            setMyData(originalData);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            {/* Movie Poster */}
            {item.image_url ? (
                <Image
                    source={{ uri: item.image_url }}
                    style={styles.image}
                    resizeMode="cover"
                />
            ) : null}

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>Genre: {item.genre}</Text>
            <Text style={styles.text}>Rating: {item.rating}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar />

            <Text style={styles.label}>Search Movie:</Text>
            <TextInput
                style={styles.input}
                placeholder="Type movie title..."
                onChangeText={filterData}
            />

            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
};

export default App;

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginTop: 30,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        padding: 8,
        marginBottom: 10,
        borderRadius: 5,
    },
    card: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        alignItems: 'center', // center contents
    },
    image: {
        width: 150,
        height: 220,
        borderRadius: 8,
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    text: {
        fontSize: 14,
        marginTop: 4,
    },
});


