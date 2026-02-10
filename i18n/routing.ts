import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'kh',"fr"],
 
  // Used when no locale matches
  defaultLocale: 'en',
   localePrefix: 'always',
    // Will be merged with the defaults
  localeCookie: {
    // Custom cookie name
    name: 'lang',
    // Expire in one year
    maxAge: 60 * 60 * 24 * 365
  }
});