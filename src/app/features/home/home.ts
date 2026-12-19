import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Experience } from './sections/experience/experience';
import { Stack } from './sections/stack/stack';
import { DevelopmentProcess } from './sections/process/process';
import { SocialLinks } from '../../shared/social-links/social-links';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, Hero, DevelopmentProcess, Projects, Experience, Stack, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly profile = profile;
}
