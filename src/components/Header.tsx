import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X, Heart, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { useCart } from '@/context/CartContext';
import { useWatchlist } from '@/context/WatchlistContext';
import { useAuth } from '@/context/AuthContext';

import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();
  const { getCartCount } = useCart();
  const { getWatchlistCount } = useWatchlist();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results page or filter categories
      window.location.href = `/categories?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-heritage border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-saffron p-2 rounded-lg">
              <span className="text-primary-foreground font-bold text-xl font-noto">कम</span>
            </div>
            <div>
              <h1 className="text-xl font-bold font-noto text-primary">KalaMitra</h1>
              <p className="text-xs text-muted-foreground">{t('Har Haath Ko Pehchaan')}</p>
            </div>
          </div>
          </a>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search for crafts, artisans, regions...')}
                className="pl-10 bg-background/50"
              />
            </form>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <a href="/artisans" className="nav-link">
              {t('Artisans')}
            </a>
            <a href="/categories" className="nav-link">
              {t('Categories')}
            </a>
            <a href="/regions" className="nav-link">
              {t('Regions')}
            </a>
            <a href="/stories" className="nav-link">
              {t('Stories')}
            </a>
            <a href="/blog" className="nav-link">
              {t('Blog')}
            </a>
            {!user && (
              <>
                <a href="/login" className="nav-link">
                  {t('Login')}
                </a>
                <a href="/signup" className="nav-link">
                  {t('Sign Up')}
                </a>
              </>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Globe className="h-4 w-4 mr-1" />
                  <span className="text-sm">EN</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => changeLanguage('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('hi')}>हिंदी</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {user && (
              <>
                {/* Wishlist */}
                <a href="/watchlist" className="relative inline-flex">
                  <Button variant="ghost" size="sm" className="relative">
                    <Heart className="h-5 w-5" />
                    {getWatchlistCount() > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getWatchlistCount()}
                      </span>
                    )}
                  </Button>
                </a>

                {/* Cart */}
                <a href="/cart" className="relative inline-flex">
                  <Button variant="ghost" size="sm" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    {getCartCount() > 0 && (
                      <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getCartCount()}
                      </span>
                    )}
                  </Button>
                </a>

                {/* User Account */}
                <a href="/account">
                  <Button variant="ghost" size="sm">
                    <User className="h-5 w-5" />
                  </Button>
                </a>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border py-4">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input 
                  placeholder="Search crafts, artisans..." 
                  className="pl-10"
                />
              </div>
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-3">
              <a href="/artisans" className="block py-2 nav-link">
                {t('Artisans')}
              </a>
              <a href="/categories" className="block py-2 nav-link">
                {t('Categories')}
              </a>
              <a href="/regions" className="block py-2 nav-link">
                {t('Regions')}
              </a>
              <a href="/stories" className="block py-2 nav-link">
                {t('Stories')}
              </a>
              <a href="/blog" className="block py-2 nav-link">
                {t('Blog')}
              </a>

              {user && (
                <>
                  <div className="border-t border-border my-3 pt-3">
                    <div className="flex items-center justify-between px-2 py-2">
                      <a href="/watchlist" className="flex items-center space-x-2 nav-link">
                        <Heart className="h-4 w-4" />
                        <span>{t('Watchlist')}</span>
                        {getWatchlistCount() > 0 && (
                          <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {getWatchlistCount()}
                          </span>
                        )}
                      </a>
                    </div>
                    <div className="flex items-center justify-between px-2 py-2">
                      <a href="/cart" className="flex items-center space-x-2 nav-link">
                        <ShoppingBag className="h-4 w-4" />
                        <span>{t('Cart')}</span>
                        {getCartCount() > 0 && (
                          <span className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {getCartCount()}
                          </span>
                        )}
                      </a>
                    </div>
                    <div className="flex items-center justify-between px-2 py-2">
                      <a href="/account" className="flex items-center space-x-2 nav-link">
                        <User className="h-4 w-4" />
                        <span>{t('Account')}</span>
                      </a>
                    </div>
                  </div>
                </>
              )}

              {!user && (
                <>
                  <a href="/login" className="block py-2 nav-link">
                    {t('Login')}
                  </a>
                  <a href="/signup" className="block py-2 nav-link">
                    {t('Sign Up')}
                  </a>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
