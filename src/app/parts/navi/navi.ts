import { Component } from '@angular/core';
import { Signal } from '../../../../node_modules/@angular/core/types/_chrome_dev_tools_performance-chunk';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navi',
  imports: [RouterLink],
  templateUrl: './navi.html',
  styleUrl: './navi.css',
})

export class Navi {
  author:string = 'Isar';
  
}
