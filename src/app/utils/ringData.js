const BASE_IMAGE_URL = 'https://yuxyqhdkerbpjrpbeynf.supabase.co/storage/v1/object/public/ring-images';

export const ringData = {
  Boreas: {
    reference: '005',
    imageUrl: `${BASE_IMAGE_URL}/Boreas.png`,
    stones: { count: 2, oro: ['Zafiro', 'Aguamarina'], plata: ['Zafiro', 'Aguamarina'] }
  },
  Galerno: {
    reference: '001',
    imageUrl: `${BASE_IMAGE_URL}/Galerno.png`,
    stones: { count: 1, oro: ['Prehennite'], plata: ['Prehennite'] }
  },
  Plasma: {
    reference: '006',
    imageUrl: `${BASE_IMAGE_URL}/Plasma.png`,
    stones: { count: 1, oro: ['Peridoto'], plata: ['Zafiro'] }
  },
  Ecos: {
    reference: '003',
    imageUrl: `${BASE_IMAGE_URL}/Ecos.png`,
    stones: { count: 0 }
  },
  Aquilo: {
    reference: '005',
    imageUrl: `${BASE_IMAGE_URL}/Aquilo.png`,
    stones: { count: 2, oro: ['Peridoto', 'Amatista'], plata: ['Peridoto', 'Amatista'] }
  },
  Coriolis: {
    reference: '007',
    imageUrl: `${BASE_IMAGE_URL}/Coriolis.png`,
    stones: { count: 1, oro: ['Granate'], plata: ['Granate'] }
  },
  Eterno: {
    reference: '009',
    imageUrl: `${BASE_IMAGE_URL}/Eterno.png`,
    stones: { count: 1, oro: ['Blanco'], plata: ['Blanco'] }
  },
  Poniente: {
    reference: '002',
    imageUrl: `${BASE_IMAGE_URL}/Poniente.png`,
    stones: { count: 1, oro: ['Naranja'], plata: ['Naranja'] }
  },
  Soplo: {
    reference: '008',
    imageUrl: `${BASE_IMAGE_URL}/Soplo.png`,
    stones: { count: 1, oro: ['Amatista'], plata: ['Zafiro'] }
  },
  Susurro: {
    reference: '004',
    imageUrl: `${BASE_IMAGE_URL}/Susurro.png`,
    stones: { count: 1, oro: ['Aguamarina'], plata: ['Zafiro'] }
  }
};

export const ringImageUrls = Object.fromEntries(
  Object.entries(ringData).map(([name, data]) => [name, data.imageUrl])
);

export const ringStoneDefaults = Object.fromEntries(
  Object.entries(ringData).map(([name, data]) => [name, data.stones || { count: 0 }])
);

export const ringReference = Object.fromEntries(
  Object.entries(ringData).map(([name, data]) => [name, data.reference])
);
