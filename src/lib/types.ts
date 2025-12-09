export type Attire = {
  id: string;
  name: string;
  type: 'Mempelai Wanita' | 'Mempelai Pria' | 'Tradisional';
  price: number;
  imageId: string;
};

export type Stylist = {
  id: string;
  name:string;
  specialty: string;
  imageId: string;
};
