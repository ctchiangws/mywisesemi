
import React from 'react';
import { BadgeCheck, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';

const Header = () => {
  const { t } = useLanguage();
  
  return (
    <header className="bg-gradient-to-r from-wisesemi-dark via-wisesemi-dark to-wisesemi w-full py-3 px-6 shadow-lg sticky top-0 z-40 border-b border-white/10">
      <div className="flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/1e3c6d26-e204-4ded-b1b2-e4d24e6e00f0.png" 
            alt="WiseSemi Logo" 
            className="h-10 mr-3" 
          />
          <h1 className="text-white text-xl md:text-2xl font-semibold tracking-tight">{t('intranet')}</h1>
        </Link>
        <Link
          to="/documents/quality-policy"
          title={t('quality.learn_more')}
          className="hidden sm:flex items-center gap-2 rounded-full px-3 py-1 mx-4 text-white/90 hover:bg-white/10 hover:text-white transition-colors min-w-0"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 text-wisesemi-dark px-2.5 py-0.5 text-xs font-bold shadow shrink-0">
            <BadgeCheck className="h-3.5 w-3.5" />
            {t('quality.iso_badge')}
          </span>
          <span className="hidden md:inline text-sm font-semibold italic truncate">
            {t('quality.slogan')}
          </span>
        </Link>
        <div className="flex items-center space-x-4">
          <LanguageSelector />
          <Link 
            to="/admin" 
            className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-2 transition-colors"
            title={t('admin')}
          >
            <Settings className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
