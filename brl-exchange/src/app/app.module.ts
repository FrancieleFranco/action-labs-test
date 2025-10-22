import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';

// Pages
import { HomeComponent } from './pages/home/home.component';

// Components
import { HeaderComponent } from './core/components/header/header.component';
import { FooterComponent } from './core/components/footer/footer.component';
import { InputCurrencyComponent } from './core/components/input/input.component';
import { ButtonComponent } from './core/components/button/button.component';
import { CardCurrentComponent } from './core/components/card-current/card-current.component';
import { CardHistoryComponent } from './core/components/card-history/card-history';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    InputCurrencyComponent,
    ButtonComponent,
    CardCurrentComponent,
    CardHistoryComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
