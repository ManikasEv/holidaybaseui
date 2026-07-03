import { apartments } from '../data/apartments'
import { useI18n } from './LanguageContext'

export function useApartmentContent(id) {
  const { t, m } = useI18n()
  const base = apartments.find((a) => a.id === id) ?? apartments[0]
  const copy = m.apartments[base.id]

  const amenityCategories = (base.amenityCategories ?? []).map((cat) => ({
    key: cat.key,
    title: t(`amenities.categories.${cat.key}`),
    note: cat.noteKey ? t(`amenities.notes.${cat.noteKey}`) : null,
    items: cat.items.map((itemKey) => ({
      key: itemKey,
      label: t(`amenities.items.${itemKey}`),
    })),
  }))

  const surroundings = (base.surroundings ?? []).map((group) => ({
    key: group.key,
    title: t(`location.categories.${group.key}`),
    items: group.items.map((place) => ({
      key: place.key,
      distance: place.distance,
      name: t(`location.places.${place.key}`),
    })),
  }))

  return {
    ...base,
    name: copy.name,
    badge: copy.badge,
    distanceToBeach: copy.distanceToBeach,
    description: copy.description,
    highlights: copy.highlights,
    amenityCategories,
    surroundings,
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
