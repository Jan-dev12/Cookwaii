import { TextInput as RNTextInput, TextInputProps } from 'react-native';
import { POLICE } from './Texte';

export default function ChampTexte({ style, ...props }: TextInputProps)
{
  return <RNTextInput style={[{ fontFamily: POLICE }, style]} placeholder='#9a8aa5' {...props} />;
}