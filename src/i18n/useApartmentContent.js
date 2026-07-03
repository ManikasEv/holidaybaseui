import { apartments } from '../data/apartments'
import { useI18n } from './LanguageContext'

export function useApartmentContent(id) {
  const { t, m } = useI18n()
  const base = apartments.find((a) => a.id === id) ?? apartments[0]
  const copy = m.apartments[base.id]

  return {
    ...base,
    name: copy.name,
    badge: copy.badge,
    distanceToBeach: copy.distanceToBeach,
    description: copy.description,
    highlights: copy.highlights,
    amenities: base.amenityKeys.map((key) => ({
      icon: key,
      label: t(`amenities.${key}`),
    })),
    nearby: base.nearby.map((place) => ({
      ...place,
      name: t(`location.places.${place.key}`),
    })),
    policies: base.policyTimes
      ? {
          checkIn: base.policyTimes.checkIn,
          checkOut: t('policies.until', { time: base.policyTimes.checkOut }),
          pets: t('policies.petsValue'),
          parties: t('policies.partiesValue'),
          minAge: t('policies.minAgeValue'),
          languages: t('policies.languagesValue'),
        }
      : null,
  }
}

export function useAllApartments() {
  const { m } = useI18n()
  return apartments.map((base) => {
    const copy = m.apartments[base.id]
    return {
      ...base,
      name: copy.name,
      badge: copy.badge,
      distanceToBeach: copy.distanceToBeach,
      description: copy.description,
      highlights: copy.highlights,
    }
  })
}
