import React, { useContext, useEffect } from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'
import { AppwriteContext } from './appwrite/AppwriteContext'
import {AppFooter} from './components/Footer'

const Profile = () => {
  const { user, logout } = useContext(AppwriteContext)

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>No user information available.</Text>
      </View>
    )
  }

  return (
    <>
    <View style={styles.container}>
     
      <Text style={styles.heading}>Your Profile</Text>
      <Text style={styles.field}>Name: {user.name}</Text>
      <Text style={styles.field}>Email: {user.email}</Text>
      {user.$id && <Text style={styles.field}>ID: {user.$id}</Text>}

      <Pressable onPress={logout} style={styles.button}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
      
    </View>
    <AppFooter/>
    </>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'brown',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  heading: {
    fontSize: 24,
    marginBottom: 16,
  },
  field: {
    fontSize: 18,
    marginBottom: 8,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#6b6262',
    padding: 12,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  message: {
    fontSize: 18,
    color: '#666',
  },
})