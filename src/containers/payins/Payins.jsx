import { Container, Group } from '../../components/group-container/Container.jsx';
import { useState, useEffect } from 'react';
import { CreatePayinForm, Payin } from '../../components/payin/Payin.jsx';

export const Payins = ({ circleConnector }) => {
  const [payins, setPayins] = useState([]);
  const [showCreatePayingForm, setShowCreatePayinForm] = useState(false);

  useEffect(() => {
    getPayins();
  }, []);

  const getPayins = async () => {
    const res = await circleConnector.getPayins();

    setPayins(res);
  };

  const createPayin = async (formData) => {
    await circleConnector.createPayin(formData);

    await getPayins();
  };

  return <>
    <Container title={'Payins'}>
      <Group title={'Payins'} controls={<>
        <a href={'#'} onClick={() => setShowCreatePayinForm(!showCreatePayingForm)}>New</a>
        <a href={'#'} onClick={getPayins}>Refresh</a>
      </>}>
        {!showCreatePayingForm ? null : <CreatePayinForm submitForm={createPayin}/>}

        {payins.map((p, i) =>
          <Payin key={`payin-${i}`} circleConnector={circleConnector} {...p}/>)}

      </Group>
    </Container>
  </>;
};