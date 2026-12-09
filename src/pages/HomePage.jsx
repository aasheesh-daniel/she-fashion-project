import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '../lib/useSEO';
import CurtainReveal from '../components/CurtainReveal';
import HeroScrollStory from '../components/HeroScrollStory';
import { CrimsonMarquee } from '../components/CrimsonMarquee';
import SixMoods from '../components/SixMoods';
import TryTheLook from '../components/TryTheLook';
import PickAStyle from '../components/PickAStyle';
import SpotlightCarousel from '../components/SpotlightCarousel';
import FeelTheDrape from '../components/FeelTheDrape';
import BridalArc from '../components/BridalArc';
import FashionInMotion from '../components/FashionInMotion';
import WeaveStudio from '../components/WeaveStudio';
import { scrollToSection } from '../lib/heroLayout';

export default function HomePage({ items = [], savedIds = [], onToggleSave }) {
  const [curtainKey, setCurtainKey] = useState(0);
  const navigate = useNavigate();

  useSEO({
    title: 'She Fashion Jaipur | Best Sarees, Bridal Lehengas & Designer Suits in Mansarovar',
    description:
      'Discover She Fashion at Astha Enclave, Mansarovar, Jaipur — grand collection of bridal lehengas, Banarasi & Kanjeevaram silk sarees, designer party wear sarees, festive suits & Indo-Western couture.',
    keywords:
      'She Fashion Jaipur, bridal lehenga Jaipur, silk sarees Mansarovar, designer sarees Jaipur, Astha Enclave Mansarovar, wedding lehenga showroom Jaipur',
    path: '/'
  });

  // jump to the Try the Look section (the helper keeps it fully visible under the top strip)
  const scrollToTryLook = () => {
    scrollToSection('try-the-look');
  };

  return (
    <>
      <CurtainReveal triggerKey={curtainKey} />
      <HeroScrollStory
        onExploreTryLook={scrollToTryLook}
        onReplayCurtain={() => setCurtainKey((k) => k + 1)}
      />
      <CrimsonMarquee />
      <SixMoods
        items={items}
        onSelectMood={(item) => navigate(`/collection?category=${encodeURIComponent(item.category)}`)}
      />
      <TryTheLook items={items} savedIds={savedIds} onToggleSave={onToggleSave} />
      <PickAStyle
        items={items}
        onPickItem={(item) => navigate(`/collection?focus=${encodeURIComponent(item.id)}`)}
      />
      <SpotlightCarousel items={items} savedIds={savedIds} onToggleSave={onToggleSave} />
      <FeelTheDrape items={items} />
      <BridalArc items={items} savedIds={savedIds} onToggleSave={onToggleSave} />
      <FashionInMotion items={items} savedIds={savedIds} onToggleSave={onToggleSave} />
      <WeaveStudio />
    </>
  );
}
