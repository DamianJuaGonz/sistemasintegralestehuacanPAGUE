import { Component } from '@angular/core';
import { Landpague1 } from '../PartesLanding/landpague1/landpague1';
import { Landpague2 } from '../PartesLanding/landpague2/landpague2';
import { Landpague3 } from '../PartesLanding/landpague3/landpague3';
import { Landpague4 } from '../PartesLanding/landpague4/landpague4';
import { Landpague5 } from '../PartesLanding/landpague5/landpague5';


@Component({
  selector: 'app-landin-page',
  imports: [Landpague1,Landpague2,Landpague3,Landpague4,Landpague5],
  templateUrl: './landin-page.html',
  styleUrl: './landin-page.css',
})
export class LandinPage {}
