import productsData from '@/data/plitonosky_products.json';
import PlateCarriersClient from './PlateCarriersClient';

export const metadata = {
  title: 'Плитоноски — MultiTac',
  description: 'Категорія плитоносок: фільтри, сортування, ціни та наявність.',
};

export default function Page() {
  return <PlateCarriersClient productsData={productsData} />;
}
