import StartButton from '../../components/StartButton';

export default {
  title: 'Components/StartButton',
  component: StartButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export const Default = {
  args: {
    onClick: () => alert('Start Tracking clicked!'),
  },
};