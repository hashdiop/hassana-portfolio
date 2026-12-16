export type Mode = 'dark' | 'light'

export const THEME_KEY = 'chd-theme'

// Script exécuté dans <head> avant l'affichage : applique le choix enregistré,
// sinon le réglage clair/sombre de l'appareil. Évite le flash au chargement.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){}})()`
