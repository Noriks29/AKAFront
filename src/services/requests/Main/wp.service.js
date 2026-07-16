import api from '@services/interceptor';
import { useAuthStore } from '@stores/auth'
class WpService {
  async My() {
    try {
      const response = await api.get('/api/wp/my');
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
  async GetWp(id) {
    try {
      const response = await api.get(`/api/wp/${id}`);
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
  async CreateWp(data) {
    try {
      const response = await api.post(`/api/wp/create`, data);
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
  LogOut(){
    const auth = useAuthStore()
    auth.logout()
  }

}

export const wpService = new WpService();