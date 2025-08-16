import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import ToDoList from '../ToDoList';
import ToDoForm from '../ToDoForm';

export default function Index() {
  const [tasks, setTasks] = useState<string[]>([
    'Finish homework',
    'Buy groceries',
    'Walk the dog'
  ]);

  const addTask = (taskText: string) => {
    setTasks([...tasks, taskText]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <View style={styles.content}>
        <ToDoList tasks={tasks} />
        <ToDoForm addTask={addTask} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 20,
  },
});
