import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ToDoFormProps {
  addTask: (task: string) => void;
}

function ToDoForm({ addTask }: ToDoFormProps) {
  const [taskText, setTaskText] = useState<string>('');
  const [availableTasks, setAvailableTasks] = useState<string[]>([]);

  useEffect(() => {
    const loadTasks = () => {
      try {
        const tasksData = require('./data/tasks.json');
        console.log('Successfully loaded tasks:', tasksData);
        setAvailableTasks(tasksData.tasks);
      } catch (error) {
        console.error('Error loading tasks from JSON:', error);
      }
    };

    loadTasks();
  }, []);

  const handleAddTask = () => {
    if (taskText.trim()) {
      addTask(taskText);
      setTaskText(''); 
    }
  };

  const generateRandomTask = () => {
    if (availableTasks.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableTasks.length);
      const randomTask = availableTasks[randomIndex];
      setTaskText(randomTask);
    }
  };

  return (
    <View style={styles.formContainer}>
      <View style={styles.form}>
        <Text style={styles.formTitle}>Add New Task</Text>
        <TextInput 
          style={styles.input} 
          placeholder="What needs to be done?" 
          placeholderTextColor="#94a3b8"
          onChangeText={(text: string) => setTaskText(text)}
          value={taskText}
        />
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]} 
            onPress={handleAddTask}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>➕ Add Task</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]} 
            onPress={generateRandomTask}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>🎲 Random Task</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    marginTop: 8,
  },
  form: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 18,
    padding: 20,
    fontSize: 16,
    backgroundColor: '#f8fafc',
    marginBottom: 24,
    color: '#1e293b',
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 14,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryButton: {
    backgroundColor: '#667eea',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#f1f5f9',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  secondaryButtonText: {
    color: '#64748b',
    fontSize: 17,
    fontWeight: '600',
  },
});

export default ToDoForm;
