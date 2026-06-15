// frontend/src/utils/mockShap.js

export function generateMockShap(tx) {
  const isHighRisk = parseFloat(tx.ensemble_score) > 0.8;
  const isMediumRisk = parseFloat(tx.ensemble_score) > 0.5 && parseFloat(tx.ensemble_score) <= 0.8;

  const features = [];

  if (isHighRisk) {
    features.push({ feature: 'Amount Z-Score', value: (Math.random() * 0.15 + 0.15).toFixed(3) });
    features.push({ feature: 'Velocity (1h)', value: (Math.random() * 0.1 + 0.1).toFixed(3) });
    features.push({ feature: 'New Beneficiary', value: (Math.random() * 0.08 + 0.05).toFixed(3) });
    features.push({ feature: 'Foreign IP Match', value: (Math.random() * 0.08 + 0.05).toFixed(3) });
    features.push({ feature: 'KYC Tier', value: -(Math.random() * 0.04 + 0.01).toFixed(3) });
  } else if (isMediumRisk) {
    features.push({ feature: 'Velocity (24h)', value: (Math.random() * 0.08 + 0.05).toFixed(3) });
    features.push({ feature: 'Amount Z-Score', value: (Math.random() * 0.05 + 0.02).toFixed(3) });
    features.push({ feature: 'Trusted Device', value: -(Math.random() * 0.06 + 0.02).toFixed(3) });
    features.push({ feature: 'KYC Tier', value: -(Math.random() * 0.04 + 0.01).toFixed(3) });
  } else {
    features.push({ feature: 'Trusted Device', value: -(Math.random() * 0.1 + 0.05).toFixed(3) });
    features.push({ feature: 'Established Beneficiary', value: -(Math.random() * 0.08 + 0.03).toFixed(3) });
    features.push({ feature: 'Normal Location', value: -(Math.random() * 0.06 + 0.02).toFixed(3) });
    features.push({ feature: 'Amount Z-Score', value: (Math.random() * 0.02 + 0.01).toFixed(3) });
  }

  // Sort by absolute value so the biggest impacts are at the top
  features.sort((a, b) => Math.abs(b.value) - Math.abs(a.value));

  return features;
}
