import SetupScreen from '../SetupScreen';

export default function SetupScreenExample() {
  return (
    <SetupScreen 
      onSave={(url) => console.log('Saved URL:', url)}
      onUseMock={() => console.log('Using mock mode')}
    />
  );
}
