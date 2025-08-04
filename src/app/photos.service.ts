import { Injectable ,} from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface UnsplashResponse{
  urls:{
    regular:string
  }
}

@Injectable({
  providedIn: 'root'
})
export class PhotosService {

  constructor(private http: HttpClient) { }

  getPhoto(){
    return this.http.get<UnsplashResponse>('https://api.unsplash.com/photos/random',{
      headers:{
        Authorization: 'Client-ID yzzRvWNTYaw3Hdi3VArn3RGGE8AXmZ7RyMM2I7UxQI8'
      }
    });
  }
}
