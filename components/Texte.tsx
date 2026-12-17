import { Text as RNText, TextProps } from 'react-native';

export const POLICE = 'Comfortaa_400Regular';
export const POLICE_GRAS = 'Comfortaa_700Bold';
export const POLICE_TITRE = 'CherryBombOne_400Regular';

export default function Texte({ style, ...props }: TextProps)
{
  return <RNText style={[{ fontFamily: POLICE }, style]} {...props} />;
}

export function Titre({ style, ...props }: TextProps)
{
  return <RNText style={[{ fontFamily: POLICE_TITRE }, style]} {...props} />;
}