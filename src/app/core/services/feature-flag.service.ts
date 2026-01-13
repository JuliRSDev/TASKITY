import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import {
    fetchAndActivate,
    getRemoteConfig,
    getValue,
    RemoteConfig,
} from 'firebase/remote-config';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FeatureFlagService {
  private firebaseApp = initializeApp(environment.firebase);
  private remoteConfig: RemoteConfig;

  private featureFlags = new BehaviorSubject<{ [key: string]: boolean }>({
    flag_create_task: true, // Default value until loaded from Remote Config
  });

  constructor() {
    this.remoteConfig = getRemoteConfig(this.firebaseApp);

    // Set the minimum fetch interval
    this.remoteConfig.settings.minimumFetchIntervalMillis = 0;

    this.remoteConfig.defaultConfig = {
      'flag_create_task': true,
    };

    // Load remote configuration
    this.loadRemoteConfig();
    setInterval(() => this.loadRemoteConfig(), 30000);
  }

  private async loadRemoteConfig(): Promise<void> {
    try {
      // Fetch and activate remote configuration values
      const activated = await fetchAndActivate(this.remoteConfig);

      // Get the feature flag value
      const createTaskFlag = getValue(this.remoteConfig, 'flag_create_task');

      // Update the BehaviorSubject with the new value
      this.featureFlags.next({
        flag_create_task: createTaskFlag.asBoolean(),
      });
    } catch (error) {
      console.error('Error loading remote configuration:', error);
    }
  }

  // Force reload of remote configuration
  async refreshRemoteConfig(): Promise<void> {
    return this.loadRemoteConfig();
  }

  // Check if a feature flag is enabled
  isFeatureEnabled(key: string): boolean {
    return this.featureFlags.value[key] === true;
  }

  // Get the observable for a specific flag
  getFeatureFlag(key: string): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      this.featureFlags.subscribe((flags) => {
        observer.next(flags[key] === true);
      });
    });
  }
}