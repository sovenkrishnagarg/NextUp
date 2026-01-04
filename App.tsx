
import React, { useState, useEffect, useMemo } from 'react';
import { AppScreen, User, Task, EnergyLevel } from './types';
import { Layout } from './components/Layout';
import { LoginScreen } from './screens/LoginScreen';
import { NextUpScreen } from './screens/NextUpScreen';
import { AddTaskScreen } from './screens/AddTaskScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { ReflectionScreen } from './screens/ReflectionScreen';
import { ProfileScreen } from './screens/ProfileScreen';

const MAX_DELAYS = 3;

interface RegisteredUser {
  username: string;
  password: string;
}

const App: React.FC = () => {
  // Global State
  const [screen, setScreen] = useState<AppScreen>('AUTH');
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);

  // Computed: Get the first pending task ordered by creation
  const pendingTasks = useMemo(() => {
    return tasks.filter(t => t.status === 'pending');
  }, [tasks]);

  const activeTask = pendingTasks[0] || null;
  const nextTask = pendingTasks[1] || null;

  useEffect(() => {
    if (screen === 'REVIEW' && !activeTask) {
      setScreen('NEXT_UP');
    } else if (screen === 'REFLECTION' && !activeTask) {
      setScreen('NEXT_UP');
    } else if (screen === 'PROFILE' && !user) {
      setScreen('AUTH');
    }
  }, [screen, activeTask, user]);

  // Actions
  const handleLogin = (username: string, password: string) => {
    setAuthError(null);
    const found = registeredUsers.find(u => u.username === username && u.password === password);
    if (found) {
      setUser({ username, isLoggedIn: true, quietMode: false });
      setScreen('NEXT_UP');
    } else {
      setAuthError("Invalid credentials or account does not exist. Please sign up first.");
    }
  };

  const handleSignUp = (username: string, password: string) => {
    setAuthError(null);
    const exists = registeredUsers.some(u => u.username === username);
    if (exists) {
      setAuthError("Username already exists.");
    } else {
      setRegisteredUsers(prev => [...prev, { username, password }]);
      setUser({ username, isLoggedIn: true, quietMode: false });
      setScreen('NEXT_UP');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setTasks([]);
    setScreen('AUTH');
    setAuthError(null);
  };

  const addTask = (taskData: Omit<Task, 'id' | 'delayCount' | 'status' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      delayCount: 0,
      status: 'pending',
      createdAt: Date.now()
    };
    setTasks(prev => [...prev, newTask]);
    setScreen('NEXT_UP');
  };

  const delayTask = () => {
    if (!activeTask) return;
    
    const newDelayCount = activeTask.delayCount + 1;
    
    setTasks(prev => {
        const updatedTasks = prev.map(t => 
            t.id === activeTask.id ? { ...t, delayCount: newDelayCount } : t
        );
        
        if (newDelayCount >= MAX_DELAYS) {
            setScreen('REVIEW');
            return updatedTasks;
        } else {
            // Rotate the task to the back of the queue
            const others = updatedTasks.filter(t => t.id !== activeTask.id && t.status === 'pending');
            const finished = updatedTasks.filter(t => t.status !== 'pending');
            const moving = updatedTasks.find(t => t.id === activeTask.id)!;
            return [...others, moving, ...finished];
        }
    });
  };

  const completeTask = () => {
    setScreen('REFLECTION');
  };

  const finishReflection = (worthDoing: boolean) => {
    if (!activeTask) return;
    setTasks(prev => prev.map(t => 
      t.id === activeTask.id ? { ...t, status: 'completed' } : t
    ));
    setScreen('NEXT_UP');
  };

  const updateTask = (updates: Partial<Task>) => {
    if (!activeTask) return;
    setTasks(prev => prev.map(t => 
      t.id === activeTask.id ? { ...t, ...updates } : t
    ));
    setScreen('NEXT_UP');
  };

  const deleteTask = () => {
    if (!activeTask) return;
    setTasks(prev => prev.filter(t => t.id !== activeTask.id));
    setScreen('NEXT_UP');
  };

  const toggleQuietMode = () => {
    if (user) {
      setUser({ ...user, quietMode: !user.quietMode });
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 'AUTH':
        return <LoginScreen onLogin={handleLogin} onSignUp={handleSignUp} error={authError} />;
      case 'NEXT_UP':
        return (
          <NextUpScreen 
            task={activeTask} 
            nextTask={nextTask}
            onComplete={completeTask} 
            onDelay={delayTask}
            onAddTask={() => setScreen('ADD_TASK')}
          />
        );
      case 'ADD_TASK':
        return (
          <AddTaskScreen 
            onSave={addTask} 
            onCancel={() => setScreen('NEXT_UP')} 
          />
        );
      case 'REVIEW':
        return activeTask ? (
          <ReviewScreen 
            task={activeTask} 
            onUpdate={updateTask} 
            onDelete={deleteTask} 
          />
        ) : null;
      case 'REFLECTION':
        return activeTask ? (
          <ReflectionScreen 
            task={activeTask} 
            onReflect={finishReflection} 
          />
        ) : null;
      case 'PROFILE':
        return user ? (
          <ProfileScreen 
            user={user} 
            onToggleQuietMode={toggleQuietMode} 
            onLogout={handleLogout}
            onBack={() => setScreen('NEXT_UP')}
          />
        ) : null;
      default:
        return <NextUpScreen task={null} nextTask={null} onComplete={() => {}} onDelay={() => {}} onAddTask={() => {}} />;
    }
  };

  return (
    <Layout 
      showTopBar={screen !== 'AUTH'} 
      onProfileClick={() => setScreen('PROFILE')}
    >
      {renderScreen()}
    </Layout>
  );
};

export default App;
