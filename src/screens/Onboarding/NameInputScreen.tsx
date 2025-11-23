import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CatAvatar } from '../../components/CatAvatar';
import { GradientButton } from '../../components/GradientButton';
import { designTokens } from '../../theme/designTokens';

interface NameInputScreenProps {
  catEmoji: string;
  onConfirm: (name: string, personality: string) => void;
  onBack: () => void;
}

const personalities = ['Playful', 'Sleepy', 'Mischievous'];

export const NameInputScreen: React.FC<NameInputScreenProps> = ({
  catEmoji,
  onConfirm,
  onBack,
}) => {
  const [name, setName] = useState('');
  const [personality, setPersonality] = useState('');
  const [showPersonalityDropdown, setShowPersonalityDropdown] = useState(false);

  const isValid = name.length > 2 && personality.length > 0;

  return (
    <LinearGradient
      colors={designTokens.colors.backgroundGradient}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.avatarContainer}>
            <CatAvatar emoji={catEmoji} size={80} />
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Kitty's Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Mochi"
                placeholderTextColor={designTokens.colors.textSecondary}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Personality</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowPersonalityDropdown(!showPersonalityDropdown)}
              >
                <Text
                  style={[
                    styles.inputText,
                    !personality && styles.placeholder,
                  ]}
                >
                  {personality || 'Choose an option'}
                </Text>
              </TouchableOpacity>
              {showPersonalityDropdown && (
                <View style={styles.dropdown}>
                  {personalities.map((p) => (
                    <TouchableOpacity
                      key={p}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setPersonality(p);
                        setShowPersonalityDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownText}>{p}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <GradientButton
              title="CONFIRM ADOPTION"
              onPress={() => onConfirm(name, personality)}
              disabled={!isValid}
              fullWidth
            />
            <TouchableOpacity onPress={onBack} style={styles.skipButton}>
              <Text style={styles.skipText}>SKIP & ADD LATER</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: designTokens.layout.spacing.unit,
    paddingTop: 48,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: designTokens.layout.spacing.unit * 2,
  },
  form: {
    gap: designTokens.layout.spacing.unit,
  },
  field: {
    gap: designTokens.layout.spacing.item,
  },
  label: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textPrimary,
  },
  input: {
    height: designTokens.layout.buttonHeight,
    borderRadius: designTokens.layout.borderRadius.sm,
    borderWidth: 2,
    borderColor: designTokens.colors.borderLight,
    paddingHorizontal: designTokens.layout.spacing.element,
    justifyContent: 'center',
    backgroundColor: designTokens.colors.white,
  },
  inputText: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textPrimary,
  },
  placeholder: {
    color: designTokens.colors.textSecondary,
  },
  dropdown: {
    marginTop: 4,
    borderRadius: designTokens.layout.borderRadius.sm,
    backgroundColor: designTokens.colors.white,
    borderWidth: 2,
    borderColor: designTokens.colors.borderLight,
    overflow: 'hidden',
    ...designTokens.layout.cardShadow,
  },
  dropdownItem: {
    padding: designTokens.layout.spacing.element,
    borderBottomWidth: 1,
    borderBottomColor: designTokens.colors.borderLight,
  },
  dropdownText: {
    fontSize: designTokens.typography.sizes.micro,
    fontWeight: designTokens.typography.weights.medium,
    color: designTokens.colors.textPrimary,
  },
  buttonContainer: {
    marginTop: designTokens.layout.spacing.unit * 2,
    gap: designTokens.layout.spacing.item,
    paddingBottom: designTokens.layout.safeAreaBottom + designTokens.layout.spacing.unit,
  },
  skipButton: {
    alignItems: 'center',
    padding: designTokens.layout.spacing.element,
  },
  skipText: {
    fontSize: designTokens.typography.sizes.micro,
    color: designTokens.colors.textSecondary,
    fontWeight: designTokens.typography.weights.medium,
  },
});

