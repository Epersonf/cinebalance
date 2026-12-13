import '@fontsource/limelight';
import '@fontsource-variable/dm-sans';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { AppServices } from './app/AppServices';
import './styles/index.css';

class Bootstrap {
  private static readonly rootId = 'root';

  static start(): void {
    const services = AppServices.create(window.localStorage);
    createRoot(document.getElementById(Bootstrap.rootId)!).render(
      <StrictMode>
        <App services={services} />
      </StrictMode>,
    );
  }
}

Bootstrap.start();
