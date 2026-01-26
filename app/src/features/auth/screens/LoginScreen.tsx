import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../../../shared/components/Button';
import { useAuth } from '../context/AuthContext';
import { AppStackParamList } from '../../../app/types';
import { useTheme } from '../../../theme/useTheme';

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
    loader: {
      marginVertical: 16,
    },
  });

export function LoginScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList, 'Login'>>();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await signIn({ email, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar no momento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Bem-vindo(a)</Text>
        <Text style={styles.caption}>Faça login para acessar seus favoritos e histórico.</Text>
      </View>
      <TextInput
        placeholder="E-mail"
        placeholderTextColor={palette.textMuted}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Senha"
        placeholderTextColor={palette.textMuted}
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button label={loading ? 'Entrando...' : 'Entrar'} onPress={handleLogin} disabled={loading || !email || !password} />
      {loading && <ActivityIndicator style={styles.loader} color={palette.accent} />}
      <View style={styles.helperRow}>
        <Text style={styles.helperLabel}>Ainda não tem conta?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.helperAction}>Criar login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
