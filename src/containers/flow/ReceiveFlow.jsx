import { useEffect, useState } from 'react';
import { CreatePayinForm, Payin } from '../../components/payin/Payin.jsx';
import { ActionButton } from '../../components/button/ActionButton.jsx';
import { Group } from '../../components/group-container/Container.jsx';
import { Dialog } from '../../components/popover/Dialog.jsx';

export const ReceiveFlow = ({ circleConnector }) => {
  const [payins, setPayins] = useState([]);
  const [showCreatePayinForm, setShowCreatePayinForm] = useState(false);

  useEffect(() => {
    refreshFeed();
  }, []);

  const refreshFeed = async (options = {}) => {
    getPayins(options);
  };

  const getPayins = async (options = {}) => {
    const res = await circleConnector.getPayins(options);

    setPayins(res);
  };

  const createPayin = async (formData) => {
    await circleConnector.createPayin(formData);

    toggleCreatePayinForm();

    await getPayins();
  };

  const toggleCreatePayinForm = () => {
    setShowCreatePayinForm(!showCreatePayinForm);
  };

  const deletePayin = async ({ id }) => {
    await circleConnector.expirePayin({ id });

    await getPayins({ cache: 'skip' });
  };

  return showCreatePayinForm
    ? <Dialog onClose={toggleCreatePayinForm}
              title={'Create payment intent'}>
      <CreatePayinForm submitForm={createPayin} />
    </Dialog>
    : <>
      <Group title={'Receiving Instructions'}
             collapsed={false}
             controls={<>
               <ActionButton text={'Add Routing'}
                             icon={'plus'}
                             onClick={toggleCreatePayinForm} />
               <ActionButton label={'Refresh feed'}
                             icon={'refresh'}
                             onClick={() => refreshFeed({ cache: 'skip' })} />
             </>}>
        {payins.map((p, i) =>
          <Payin key={`payin-${i}`}
                 circleConnector={circleConnector}
                 onDelete={deletePayin}
                 {...p} />)}
      </Group>
    </>;
};