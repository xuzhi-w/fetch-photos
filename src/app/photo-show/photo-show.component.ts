import { Component } from '@angular/core';
import { PhotosService } from '../photos.service';
@Component({
  selector: 'app-photo-show',
  imports: [],
  standalone: true,
  templateUrl: './photo-show.component.html',
  styleUrl: './photo-show.component.css'
})
export class PhotoShowComponent {

  photoUrl: string = '';


  constructor(private  photosService: PhotosService){
     this.fetchPhoto();
  }


  onClick() {
    this.fetchPhoto();
  }

  fetchPhoto(){
    this.photosService.getPhoto().subscribe((response) => {
        // console.log(response.urls.regular);
        this.photoUrl = response.urls.regular;
      });
  }
}
