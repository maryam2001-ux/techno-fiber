import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName =
  | 'arrow-up-right' | 'arrow-right' | 'arrow-left' | 'chevron' | 'menu' | 'close'
  | 'sun' | 'moon' | 'globe' | 'message' | 'mail' | 'phone' | 'pin'
  | 'factory' | 'wrench' | 'truck' | 'shield' | 'award' | 'layers' | 'calendar'
  | 'play' | 'pause' | 'check' | 'grid' | 'sparkle' | 'users' | 'box' | 'mouse'
  | 'ruler' | 'flask' | 'target' | 'rail' | 'tank' | 'train' | 'kiosk' | 'manhole'
  | 'beam' | 'playground' | 'arrow-up' | 'image'
  | 'whatsapp' | 'mail-solid' | 'phone-solid' | 'pin-solid';

/** Icons that point "forward" and must mirror in RTL. */
const DIRECTIONAL = new Set<IconName>(['arrow-up-right', 'arrow-right', 'arrow-left', 'chevron']);

/** Category key (products data) -> icon. */
export const CATEGORY_ICONS: Record<string, IconName> = {
  grating: 'grid',
  handrail: 'rail',
  pultrusion: 'beam',
  kiosks: 'kiosk',
  manhole: 'manhole',
  delivery: 'truck',
  metro: 'train',
  tanks: 'tank',
  playground: 'playground',
};

/**
 * Stroke icon set (24px grid, 1.7 stroke). Add `class="metal"` for the
 * brand metallic gradient stroke, or place it inside `.chip-icon`.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.flip]': 'flips()' },
  template: `
    <svg viewBox="0 0 24 24" focusable="false">
      @switch (name()) {
        @case ('arrow-up-right') { <path d="M7 17 17 7" /><path d="M8 7h9v9" /> }
        @case ('arrow-right') { <path d="M5 12h14" /><path d="m13 6 6 6-6 6" /> }
        @case ('arrow-left') { <path d="M19 12H5" /><path d="m11 18-6-6 6-6" /> }
        @case ('arrow-up') { <path d="M12 19V5" /><path d="m6 11 6-6 6 6" /> }
        @case ('chevron') { <path d="m9 6 6 6-6 6" /> }
        @case ('menu') { <path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /> }
        @case ('close') { <path d="M18 6 6 18" /><path d="m6 6 12 12" /> }
        @case ('sun') { <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /> }
        @case ('moon') { <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /> }
        @case ('globe') { <circle cx="12" cy="12" r="9.5" /><path d="M12 2.5a14 14 0 0 0 0 19 14 14 0 0 0 0-19" /><path d="M2.5 12h19" /> }
        @case ('message') { <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /> }
        @case ('mail') { <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 7 7.9 5.3a2 2 0 0 0 2.2 0L21 7" /> }
        @case ('phone') { <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /> }
        @case ('pin') { <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /> }
        @case ('factory') { <path d="M2 20V9l6 4V9l6 4V4h6a2 2 0 0 1 2 2v14Z" /><path d="M2 20h20" /><path d="M7 17h1M12 17h1M17 17h1" /> }
        @case ('wrench') { <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9Z" /> }
        @case ('truck') { <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.4H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /> }
        @case ('shield') { <path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z" /><path d="m9 12 2 2 4-4" /> }
        @case ('award') { <circle cx="12" cy="8" r="6" /><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1" /> }
        @case ('layers') { <path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8Z" /><path d="m2 12.6 9.2 4.2a2 2 0 0 0 1.6 0l9.2-4.2" /><path d="m2 17.6 9.2 4.2a2 2 0 0 0 1.6 0l9.2-4.2" /> }
        @case ('calendar') { <rect x="3" y="4" width="18" height="17" rx="2.5" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" /> }
        @case ('play') { <path d="M7 4.8v14.4a1 1 0 0 0 1.5.9l11.5-7.2a1 1 0 0 0 0-1.8L8.5 3.9A1 1 0 0 0 7 4.8Z" /> }
        @case ('pause') { <rect x="6" y="4.5" width="4" height="15" rx="1.2" /><rect x="14" y="4.5" width="4" height="15" rx="1.2" /> }
        @case ('check') { <path d="M20 6 9 17l-5-5" /> }
        @case ('grid') { <rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /> }
        @case ('sparkle') { <path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="M12 7.5 13.4 10.6 16.5 12 13.4 13.4 12 16.5 10.6 13.4 7.5 12 10.6 10.6Z" /> }
        @case ('users') { <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /> }
        @case ('box') { <path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7Z" /><path d="m3.3 7 8.7 5 8.7-5M12 22V12" /> }
        @case ('mouse') { <rect x="6" y="2.5" width="12" height="19" rx="6" /><path d="M12 7v3" /> }
        @case ('ruler') { <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z" /><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2" /> }
        @case ('flask') { <path d="M10 2v7.3L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.3V2" /><path d="M8.5 2h7M7 16h10" /> }
        @case ('target') { <circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="12" r="5.5" /><circle cx="12" cy="12" r="1.5" /> }
        @case ('rail') { <path d="M3 7h18M3 13h18" /><path d="M5 7v13M12 7v13M19 7v13" /><circle cx="5" cy="5" r="1.2" /><circle cx="19" cy="5" r="1.2" /> }
        @case ('tank') { <ellipse cx="12" cy="5" rx="8" ry="2.8" /><path d="M4 5v14c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8V5" /><path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8" /> }
        @case ('train') { <rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 10h14M12 3v7" /><path d="M8.5 13.5h.01M15.5 13.5h.01" /><path d="m8 17-2 4M16 17l2 4" /> }
        @case ('kiosk') { <path d="M3 9.5 12 3l9 6.5" /><path d="M5 8.5V21h14V8.5" /><path d="M9.5 21v-6h5v6" /><path d="M8.5 11.5h7" /> }
        @case ('manhole') { <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5.5" /><path d="M8.2 10.5h7.6M7.6 13.5h8.8" /> }
        @case ('beam') { <path d="M4 5h16M4 19h16M12 5v14" /><path d="M7 5v2M17 5v2M7 17v2M17 17v2" /> }
        @case ('playground') { <path d="M4 21V9l4-5 4 5v12" /><path d="M4 13h8" /><path d="M12 11c4 0 5 2 8 10" /> }
        @case ('whatsapp') { <path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z" /> }
        @case ('mail-solid') { <rect x="2" y="4.5" width="20" height="15" rx="3" fill="currentColor" stroke="none" /><path class="ink" d="m3.2 7 7.9 5.4a1.6 1.6 0 0 0 1.8 0L20.8 7" /> }
        @case ('phone-solid') { <path fill="currentColor" stroke="none" d="M6.6 2.2c.6-.2 1.3.1 1.6.6l1.9 3.4c.3.6.2 1.3-.3 1.8l-1.5 1.4a12.6 12.6 0 0 0 6.3 6.3l1.4-1.5c.5-.5 1.2-.6 1.8-.3l3.4 1.9c.6.3.9 1 .6 1.6l-.8 2.4a2.6 2.6 0 0 1-2.8 1.8C9.8 21 3 14.2 2.4 6.4a2.6 2.6 0 0 1 1.8-2.8Z" /> }
        @case ('pin-solid') { <path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 1.8a8.2 8.2 0 0 0-8.2 8.2c0 6.2 8.2 12.2 8.2 12.2s8.2-6 8.2-12.2A8.2 8.2 0 0 0 12 1.8Zm0 11.4a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Z" /> }
        @case ('image') { <rect x="3" y="3" width="18" height="18" rx="2.5" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" /> }
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  protected readonly flips = computed(() => DIRECTIONAL.has(this.name()));
}
