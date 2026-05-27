import { StorageService } from '../../services/StorageService.js';

const INIT_PARAM_NAME = 'init';

export const HydrateState = ({ children }) => {
  const originalLocation = new URL(window.location.toString());
  const queryParams = originalLocation.searchParams;

  const hydrateParam = queryParams.get(INIT_PARAM_NAME);
  if (hydrateParam) {
    let initState = null;
    try {
      initState = JSON.parse(atob(hydrateParam));

      console.log('Found hydration state', initState);

      if (initState) {
        Object.entries(initState).forEach(([key, value]) => {
          const storageManager = new StorageService(key);
          if (storageManager.get()) {
            console.warn('Skipping hydration, as the storage contains a value');
          } else {
            storageManager.set(value);
            console.warn(`Hydrated the storage ${key} with provided value`, value);
          }
        });
      }
    } catch (error) {
      console.error('Bad formatting of the init param; should be a JSON encoded as base64');
    } finally {
      originalLocation.searchParams.delete(INIT_PARAM_NAME);
      window.location.href = originalLocation.toString();
    }
  }

  return <>{children}</>;
};