import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Experience } from './sections/experience/experience';
import { Stack } from './sections/stack/stack';
import { DevelopmentProcess } from './sections/process/process';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, Hero, DevelopmentProcess, Projects, Experience, Stack, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
