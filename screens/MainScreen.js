import { useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { calculatePay } from '../utils/payCalculator';

const ACCENT = '#1E63D6';

// Turns a number into a currency string with 2 decimals, e.g. 800 -> "$800.00".
function formatMoney(value) {
  return '$' + value.toFixed(2);
}

// Checks one text field. Returns an error message, or '' if the value is valid.
// - trim() removes spaces so " 40 " is read as "40".
// - Number() converts the whole string. Unlike parseFloat, Number("12abc")
//   gives NaN instead of 12, so mixed text is rejected.
// - Number.isFinite() is false for NaN and Infinity.
function validateNumber(text, fieldName) {
  const trimmed = text.trim();
  if (trimmed === '') {
    return fieldName + ' is required.';
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return fieldName + ' must be a number.';
  }
  if (value < 0) {
    return fieldName + ' cannot be negative.';
  }
  return '';
}

export default function MainScreen() {
  // useState for each input. TextInput always gives us text (a string),
  // so we store strings and only convert to numbers when Calculate is pressed.
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // results is null until the first successful calculation.
  const [results, setResults] = useState(null);

  // One error message per field. An empty string means "no error".
  const [errors, setErrors] = useState({ hours: '', hourlyRate: '', taxRate: '' });

  function handleCalculate() {
    // Hide the keyboard so the results are visible.
    Keyboard.dismiss();

    // Read the current values from state and validate each one.
    const newErrors = {
      hours: validateNumber(hours, 'Hours worked'),
      hourlyRate: validateNumber(hourlyRate, 'Hourly rate'),
      taxRate: validateNumber(taxRate, 'Tax rate'),
    };

    // Extra rule for tax: it is a percentage, so it must be 0 to 100.
    if (newErrors.taxRate === '' && Number(taxRate.trim()) > 100) {
      newErrors.taxRate = 'Tax rate must be between 0 and 100.';
    }

    setErrors(newErrors);

    // Stop here if any field has an error. Nothing is calculated.
    if (newErrors.hours !== '' || newErrors.hourlyRate !== '' || newErrors.taxRate !== '') {
      setResults(null);
      return;
    }

    // All three are valid, so it is safe to convert them to numbers.
    const result = calculatePay(
      Number(hours.trim()),
      Number(hourlyRate.trim()),
      Number(taxRate.trim())
    );
    setResults(result);
  }

  function handleClear() {
    setHours('');
    setHourlyRate('');
    setTaxRate('');
    setResults(null);
    setErrors({ hours: '', hourlyRate: '', taxRate: '' });
  }

  // When the user edits a field, save the new text and remove that field's error.
  // "...errors" copies the other errors so they stay as they are.
  function handleHoursChange(text) {
    setHours(text);
    setErrors({ ...errors, hours: '' });
  }

  function handleRateChange(text) {
    setHourlyRate(text);
    setErrors({ ...errors, hourlyRate: '' });
  }

  function handleTaxChange(text) {
    setTaxRate(text);
    setErrors({ ...errors, taxRate: '' });
  }

  return (
    // keyboardShouldPersistTaps="handled" lets buttons work on the first tap
    // even while the keyboard is open.
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.label}>Number of hours worked</Text>
        <TextInput
          style={[styles.input, errors.hours !== '' && styles.inputError]}
          value={hours}
          onChangeText={handleHoursChange}
          placeholder="e.g. 45"
          keyboardType="decimal-pad"
        />
        {errors.hours !== '' && <Text style={styles.errorText}>{errors.hours}</Text>}

        <Text style={styles.label}>Hourly rate ($)</Text>
        <TextInput
          style={[styles.input, errors.hourlyRate !== '' && styles.inputError]}
          value={hourlyRate}
          onChangeText={handleRateChange}
          placeholder="e.g. 20"
          keyboardType="decimal-pad"
        />
        {errors.hourlyRate !== '' && (
          <Text style={styles.errorText}>{errors.hourlyRate}</Text>
        )}

        <Text style={styles.label}>Tax rate (%)</Text>
        <TextInput
          style={[styles.input, errors.taxRate !== '' && styles.inputError]}
          value={taxRate}
          onChangeText={handleTaxChange}
          placeholder="e.g. 13"
          keyboardType="decimal-pad"
        />
        {errors.taxRate !== '' && <Text style={styles.errorText}>{errors.taxRate}</Text>}

        <View style={styles.buttonRow}>
          <Pressable
            onPress={handleCalculate}
            style={({ pressed }) => [
              styles.button,
              styles.calculateButton,
              pressed && styles.calculateButtonPressed,
            ]}
          >
            <Text style={styles.calculateText}>Calculate</Text>
          </Pressable>

          <Pressable
            onPress={handleClear}
            style={({ pressed }) => [
              styles.button,
              styles.clearButton,
              pressed && styles.clearButtonPressed,
            ]}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.resultsTitle}>Results</Text>
        {results === null && (
          <Text style={styles.hint}>Enter values and press Calculate</Text>
        )}

        {/* Before the first calculation every row shows $0.00. */}
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Pay</Text>
          <Text style={styles.rowValue}>{formatMoney(results ? results.pay : 0)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Overtime Pay</Text>
          <Text style={styles.rowValue}>
            {formatMoney(results ? results.overtimePay : 0)}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Total Pay</Text>
          <Text style={styles.rowValue}>
            {formatMoney(results ? results.totalPay : 0)}
          </Text>
        </View>
        <View style={[styles.row, styles.lastRow]}>
          <Text style={styles.rowLabel}>Tax</Text>
          <Text style={styles.rowValue}>{formatMoney(results ? results.tax : 0)}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F2F4F8',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#C5CBD3',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1A1A1A',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#D32F2F',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 13,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  calculateButton: {
    backgroundColor: ACCENT,
    marginRight: 8,
  },
  calculateButtonPressed: {
    backgroundColor: '#164AA3',
  },
  calculateText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    borderWidth: 1,
    borderColor: ACCENT,
    backgroundColor: '#FFFFFF',
    marginLeft: 8,
  },
  clearButtonPressed: {
    backgroundColor: '#E3ECFB',
  },
  clearText: {
    color: ACCENT,
    fontSize: 16,
    fontWeight: '600',
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: ACCENT,
    marginBottom: 8,
  },
  hint: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E9EE',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontSize: 16,
    color: '#444444',
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});
