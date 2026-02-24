import { ID, Account, Client } from 'appwrite'
import Constants from 'expo-constants'

const APPWRITE_ENDPOINT = Constants.expoConfig.extra.APPWRITE_ENDPOINT
const APPWRITE_PROJECT_ID = Constants.expoConfig.extra.APPWRITE_PROJECT_ID

class AppwriteService {
  client = new Client()
  account

  constructor() {
    this.client
      .setEndpoint(APPWRITE_ENDPOINT)
      .setProject(APPWRITE_PROJECT_ID)

    this.account = new Account(this.client)
  }

  async createAccount({ email, password, name }) {
    try {
      const user = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      )

      if (!user) throw new Error('Account creation failed')

      await this.login({ email, password })
      return user
    } catch (error) {
      console.log('createAccount error:', error)
      throw error
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password)
    } catch (error) {
      console.log('login error:', error)
      throw error
    }
  }



  async getCurrentUser() {
    try {
      return await this.account.get()
    } catch {
      return null
    }
  }

  async logout() {
    try {
      await this.account.deleteSession('current')
    } catch (error) {
      console.log('logout error:', error)
      throw error
    }
  }
}

export const appwriteService = new AppwriteService()
