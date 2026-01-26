import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useMemo, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../../../shared/components/Button';
import { useAuth } from '../context/AuthContext';
import { AppStackParamList } from '../../../app/types';
import { useTheme } from '../../../theme/useTheme';
import { useTranslation } from 'react-i18next';

const createStyles = (palette: ReturnType<typeof useTheme>['palette']) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.background,
      paddingHorizontal: 24,
      justifyContent: 'center',
    },
    header: {
      marginBottom: 32,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: palette.textHigh,
      marginBottom: 8,
    },
    caption: {
      color: palette.textMuted,
      fontSize: 14,
    },
    input: {
      borderWidth: 1,
      borderColor: palette.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      color: palette.textHigh,
      marginBottom: 16,
      backgroundColor: palette.card,
    },
    helperRow: {
      marginTop: 16,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    helperLabel: {
      color: palette.textMuted,
      marginRight: 6,
    },
    helperAction: {
      color: palette.accent,
      fontWeight: '600',
    },
    error: {
      color: '#f87171',
      marginBottom: 16,
      textAlign: 'center',
    },
  });

export function SignUpScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'SignUp'>>();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRef = useRef<TextInput | null>(null);
  const passwordRef = useRef<TextInput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async () => {
    setError(null);
    setLoading(true);
    try {
      await signUp({ name, email, password });
      navigation.goBack();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('signupErrorGeneric'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('signupTitle')}</Text>
        <Text style={styles.caption}>{t('signupCaption')}</Text>
      </View>
      <TextInput
        placeholder={t('signupName')}
        placeholderTextColor={palette.textMuted}
        style={styles.input}
        value={name}
        onChangeText={setName}
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <TextInput
        placeholder={t('signupEmail')}
        placeholderTextColor={palette.textMuted}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        ref={emailRef}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <TextInput
        placeholder={t('signupPassword')}
        placeholderTextColor={palette.textMuted}
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        ref={passwordRef}
        returnKeyType="done"
        onSubmitEditing={handleRegister}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        label={loading ? t('signupButtonLoading') : t('signupButton')}
        onPress={handleRegister}
        disabled={loading || !name || !email || !password}
      />
      <View style={styles.helperRow}>
        <Text style={styles.helperLabel}>{t('signupHelperLabel')}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.helperAction}>{t('signupHelperAction')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
