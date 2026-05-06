import { Container, Group } from '../../components/group-container/Container.jsx';
import styles from './Settings.module.css';

export const Settings = ({ settings, updateSettings }) => {
  const onApiKeyInput = (e) => {
    updateSettings({ circleApiKey: e.target.value });
  };

  return <>
    <Container title={'Settings'}>
      <Group title={'Circle API'}>
        <form className={styles.Container}>
          <label htmlFor={'circle-api-key'}>Circle Sandbox API Key</label>
          <input id={'circle-api-key'}
                 type={'text'}
                 placeholder={'Enter API Key'}
                 onChange={onApiKeyInput}
                 value={settings.circleApiKey ?? ''}
          />
        </form>
      </Group>
    </Container>
  </>;
};
