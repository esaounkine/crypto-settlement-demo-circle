import { useEffect, useState } from 'react';
import { CreatePayoutForm, Payout } from '../../components/payout/Payout.jsx';
import { Container, Group } from '../../components/group-container/Container.jsx';

export const Transfers = ({ circleConnector }) => {
  const [payouts, setPayouts] = useState([]);
  const [showNewPayoutForm, setShowNewPayoutForm] = useState(false);

  useEffect(() => {
    getPayouts();
  }, []);

  const getPayouts = async () => {
    const res = await circleConnector.getPayouts();

    setPayouts(res);
  };

  const createPayout = async (formData) => {
    await circleConnector.createPayout(formData);

    await getPayouts();
  };

  return <>
    <Container title={'Transfers'}>
      <Group title={'Payouts'} controls={<>
        <a href={'#'} onClick={() => setShowNewPayoutForm(!showNewPayoutForm)}>New</a>
        <a href={'#'} onClick={getPayouts}>Refresh</a>
      </>}>

        {!showNewPayoutForm ? null : <CreatePayoutForm recipients={recipients} submitForm={createPayout} />}

        {payouts.map((t, i) =>
          <Payout key={`transfer-${i}`} {...t} />)}

      </Group>

    </Container>
  </>;
};