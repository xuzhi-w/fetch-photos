import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PhotoShowComponent } from './photo-show/photo-show.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PhotoShowComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'photos';
}
