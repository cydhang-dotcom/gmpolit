/**
 * Initialize Vercel Speed Insights
 * This module handles the injection of the Speed Insights tracking script
 */

export function initSpeedInsights(): void {
  // Initialize the window.si and window.siq objects for Speed Insights
  if (typeof window !== 'undefined') {
    (window as any).si = (window as any).si || function () { 
      ((window as any).siq = (window as any).siq || []).push(arguments); 
    };

    // Load the Speed Insights script
    const script = document.createElement('script');
    script.src = '/_vercel/speed-insights/script.js';
    script.defer = true;
    document.body.appendChild(script);
  }
}
