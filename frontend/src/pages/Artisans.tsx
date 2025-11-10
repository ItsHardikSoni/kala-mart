import { useTranslation } from 'react-i18next';

const Artisans = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{t('Artisans')}</h1>
      <p>{t('Welcome to the Artisans page. Explore talented artisans here.')}</p>
    </div>
  );
};

export default Artisans;
