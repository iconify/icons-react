import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ao6yj1odn {
  d: path("M18.27 15.59c-4.6 4.41-9.32 13.73-10 14.13a2.1 2.1 0 0 1-2.46-.25c-.65-.73-1.67-1.91 3.83-12.02C16.24 5.33 17.1 4.1 20.53 4.1a6.3 6.3 0 0 1 4.8 2.26l.2.32c-2.02-2.07-6.4-2.56-7.5 0c-1.12 2.6 1.88 5.5 3.19 5.28c1.67-.3-.3-4.13-.3-4.13c2.55 4.81 1.97 3.33-2.65 7.75");
}

.c9j-91bho {
  stop-color: var(--svg-color--ff6533, #ff6533);
}

.fcgv-sgqn {
  d: path("M8.27 29.7c.68-.38 5.4-9.7 10-14.12s5.2-2.9 2.65-7.75c0 0-9.8 13.7-13.3 20.5");
}

.ftlcjeihy {
  d: path("M9.64 17.45C16.24 5.33 17.1 4.1 20.53 4.1a6.3 6.3 0 0 1 4.8 2.26A9.2 9.2 0 0 0 17.64 2H6.44a.43.43 0 0 0-.43.43V25a68 68 0 0 1 3.63-7.55");
}

.hv-g0kdfk {
  stop-color: var(--svg-color--f33, #f33);
}

.k5qfx_dfb {
  stop-color: var(--svg-color--ff4333, #ff4333);
}

.lykvjsbdr {
  stop-color: var(--svg-color--fb8840, #fb8840);
}

.mr-r6xbht {
  d: path("M26.71 11.22a9 9 0 0 0-1.19-4.53c-2-2.08-6.4-2.56-7.5 0c-1.11 2.6 1.89 5.5 3.2 5.27c1.67-.3-.3-4.12-.3-4.12c2.55 4.8 1.96 3.33-2.65 7.75s-9.32 13.73-10 14.12l-.1.05h18.1a.43.43 0 0 0 .37-.62l-4.72-9.36a.43.43 0 0 1 .16-.56a9.2 9.2 0 0 0 4.63-8");
}

.pnjr8_b7e {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.3;
}

.pxq44rr7y {
  stop-color: var(--svg-color--fbb040, #fbb040);
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.th53qjbll {
  d: path("M10.18 18c6.6-12.13 7.46-13.36 10.89-13.36a6.3 6.3 0 0 1 4.12 1.56a6.3 6.3 0 0 0-4.66-2.1c-3.43 0-4.3 1.22-10.9 13.35C4.14 27.56 5.2 28.7 5.8 29.5l.3.2c-.55-.8-.8-2.7 4.1-11.7");
}

.wu63i3bui {
  stop-color: var(--svg-color--bf3338, #bf3338);
}
</style><defs><linearGradient id="SVGHzwpVb4o" x1="13" x2="21" y1="17" y2="19" gradientUnits="userSpaceOnUse"><stop class="c9j-91bho"/><stop offset=".43" class="k5qfx_dfb"/><stop offset="1" class="hv-g0kdfk"/></linearGradient><linearGradient id="SVG6xJONbzn" x1="12" x2="26" y1="14" y2="25" href="#SVGHzwpVb4o"><stop class="wu63i3bui"/><stop offset="1" class="hv-g0kdfk"/></linearGradient><linearGradient id="SVGKGSdRbsL" x1="12.4" x2="14.4" y1="16.5" y2="18.5" href="#SVGHzwpVb4o"/><linearGradient id="SVGSQzCXbLG" x1="16" x2="15" y1="20" y2="12" href="#SVGHzwpVb4o"/><linearGradient id="SVGGCd3IbDQ" x1="13.4" x2="16" y1="16.3" y2="18" href="#SVGHzwpVb4o"><stop class="pxq44rr7y"/><stop offset="1" class="lykvjsbdr"/></linearGradient><linearGradient id="SVG33y2He8S" x1="16" x2="13" y1="6" y2="37" href="#SVGHzwpVb4o"><stop class="pnjr8_b7e"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGZNNsaetU" class="mr-r6xbht"/></defs><use fill="url(#SVGHzwpVb4o)" href="#SVGZNNsaetU"/><use fill="url(#SVG6xJONbzn)" href="#SVGZNNsaetU"/><path fill="url(#SVGKGSdRbsL)" class="fcgv-sgqn"/><path fill="url(#SVGSQzCXbLG)" class="ftlcjeihy"/><path fill="url(#SVGGCd3IbDQ)" class="ao6yj1odn"/><path fill="url(#SVG33y2He8S)" class="th53qjbll"/>`,
		"fallback": "vscode-icons:file-type-rollup",
	});
}

export default Component;
