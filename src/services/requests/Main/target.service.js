import api from '@services/interceptor';
class TarService {
  async GetTar(id){
    try {
      const response = await api.get(`/api/tar/${id}`);
      if (!response.data){
        return null
      }
      return response.data;
    } catch (error) {
      console.log(error)
    }
    return null
  }
  async UpdateTar(data, id){
    try {
      const response = await api.put(`/api/tar/${id}`, data);
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
  async DeleteTar(idTar, id){
    try {
      const response = await api.delete(`/api/tar/${id}`, idTar);
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
  async AddTar(id){
    try {
      const tar = {
        "name": "",
        "latitude": 0,
        "longitude": 0
      }
      const response = await api.post(`/api/tar/${id}`, tar);
      return response.data;
    } catch (error) {
      console.log(error)
    }
  }
}

export const tarService = new TarService();