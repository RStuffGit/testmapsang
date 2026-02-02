import { Component } from '@angular/core';
import {AppHeaderComponent} from "../../shared/header/app-header.component";
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-home-page',
    standalone: true,
    templateUrl: './home.page.html',
    imports: [
        AppHeaderComponent, RouterLink
    ],
    styleUrl: './home.page.css'
})
export class HomePage {}
