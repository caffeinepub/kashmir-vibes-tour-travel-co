export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'img-1',
    src: '/assets/generated/gulmarg-photo.dim_1200x800.jpg',
    alt: 'Snow-covered peaks and ski slopes of Gulmarg with gondola cable cars',
    title: 'Gulmarg',
  },
  {
    id: 'img-2',
    src: '/assets/generated/srinagar-photo.dim_1200x800.jpg',
    alt: 'Panoramic view of Srinagar city with traditional architecture and lakefront',
    title: 'Srinagar',
  },
  {
    id: 'img-3',
    src: '/assets/generated/dal-lake-photo.dim_1200x800.jpg',
    alt: 'Dal Lake at golden hour with shikaras and traditional houseboats',
    title: 'Dal Lake',
  },
  {
    id: 'img-4',
    src: '/assets/generated/sonamarg-photo.dim_1200x800.jpg',
    alt: 'Sonamarg meadow of gold with flowing river and snow-capped mountain peaks',
    title: 'Sonamarg',
  },
  {
    id: 'img-5',
    src: '/assets/generated/pahalgam-photo.dim_1200x800.jpg',
    alt: 'Pahalgam valley with lush pine forests and Lidder River flowing through',
    title: 'Pahalgam',
  },
];
