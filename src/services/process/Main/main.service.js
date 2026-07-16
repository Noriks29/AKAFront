import api from '@services/interceptor';
import { localStorageService } from '@stores/localStorage.service';
import { useAuthStore } from '@store/auth';
import { useWorkspaceStore } from '@store/WorkspaceData';
import { satService } from '@requests/Main/sat.service';
export class MainService {
  constructor(){
    this.auth = useAuthStore() 
    this.wp = useWorkspaceStore() 
  }
  async initGlobaldata(selectWp){
    await this.wp.clear()
    console.log(selectWp)
    if(await this.auth.SelectWP(selectWp)){
      this.wp.wpid = selectWp
      this.wp.sat = await satService.GetSat() || []
      // получение заявок
      return true
    }
    // получить информацию о выбранном wp
    // запросить все глобальные данные 
    // 
    return false
  }
  logOut(){
    this.wp.clear()
    this.auth.logout()
    localStorageService.clear();
    delete api.defaults.headers.common['Authorization'];
  }
  getWpList() {
    const wp = this.auth.workSpaces
    return wp
  }
  
}