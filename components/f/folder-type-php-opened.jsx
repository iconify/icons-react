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
		"content": `<style>.c0xyygbvy {
  stop-color: var(--svg-color--231f20, #231f20);
}

.f4f7zg3pt {
  fill: var(--svg-color--fff, #fff);
  d: path("m22.44 27.05l.5-2.57a1.3 1.3 0 0 0-.28-1.3a2.2 2.2 0 0 0-1.5-.39h-.86l.25-1.27a.16.16 0 0 0-.16-.2h-1.2a.2.2 0 0 0-.16.13l-.53 2.74a1.5 1.5 0 0 0-.36-.8a2 2 0 0 0-1.65-.6h-2.32a.2.2 0 0 0-.16.14l-1.07 5.53a.16.16 0 0 0 .16.2h1.2a.2.2 0 0 0 .16-.13l.26-1.34h.9a4 4 0 0 0 1.18-.15a2 2 0 0 0 .86-.52a3 3 0 0 0 .51-.63l-.21 1.1a.16.16 0 0 0 .16.2h1.2a.2.2 0 0 0 .16-.13l.59-3.04h.82c.35 0 .45.07.48.1s.08.13.02.43L20.9 27a.16.16 0 0 0 .16.2h1.22a.2.2 0 0 0 .15-.15m-5.54-2.13a1.3 1.3 0 0 1-.42.82a1.6 1.6 0 0 1-.99.24h-.53l.38-1.98h.7c.5 0 .7.1.79.2a1 1 0 0 1 .07.72m10.66-1.52a2 2 0 0 0-1.65-.6h-2.32a.2.2 0 0 0-.16.13l-1.08 5.53a.16.16 0 0 0 .16.2h1.21a.2.2 0 0 0 .16-.13l.26-1.34h.9a4 4 0 0 0 1.18-.15a2 2 0 0 0 .86-.52a2.6 2.6 0 0 0 .8-1.44a1.9 1.9 0 0 0-.32-1.68m-1.25 1.53a1.3 1.3 0 0 1-.42.81a1.6 1.6 0 0 1-.99.24h-.53l.38-1.98h.7c.5 0 .7.1.79.2a1 1 0 0 1 .07.72");
}

.irf8jsb_m {
  stop-color: var(--svg-color--4c6b96, #4c6b96);
}

.keoz7j0vd {
  fill: var(--svg-color--000004, #000004);
  d: path("M16.03 23.83a1.2 1.2 0 0 1 .92.26a1 1 0 0 1 .1.87a1.5 1.5 0 0 1-.47.91a2 2 0 0 1-1.09.28h-.73l.45-2.32ZM13.1 28.5h1.2l.29-1.47h1.03a4 4 0 0 0 1.13-.14a2 2 0 0 0 .8-.49a2.4 2.4 0 0 0 .75-1.35a1.7 1.7 0 0 0-.29-1.53a2 2 0 0 0-1.52-.55h-2.32Zm6.1-7h1.2l-.3 1.47h1.07a2 2 0 0 1 1.38.35a1.2 1.2 0 0 1 .23 1.14l-.5 2.57h-1.21l.47-2.45a.7.7 0 0 0-.06-.57a1 1 0 0 0-.6-.15h-.95l-.62 3.17h-1.2Zm6.24 2.34a1.2 1.2 0 0 1 .92.25a1 1 0 0 1 .11.88a1.5 1.5 0 0 1-.48.91a2 2 0 0 1-1.09.28h-.73l.45-2.32Zm-2.93 4.66h1.2l.29-1.47h1.03a4 4 0 0 0 1.13-.14a2 2 0 0 0 .8-.48a2.4 2.4 0 0 0 .76-1.36a1.7 1.7 0 0 0-.3-1.53a2 2 0 0 0-1.52-.55h-2.32Z");
}

.n_fkg2_4p {
  fill: var(--svg-color--7a9edd, #7a9edd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.ufcfqib_j {
  cx: 20.4px;
  cy: 25.4px;
  rx: 10.5px;
  ry: 5.52px;
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.vnu_pfb5m {
  cx: 20.4px;
  cy: 25.4px;
  fill: var(--svg-color--6280b6, #6280b6);
  rx: 10.09px;
  ry: 5.11px;
}

.zpri73opd {
  fill: var(--svg-color--7a9edd, #7a9edd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><radialGradient id="SVGAan5vVoI" cx="-10.32" cy="31.13" r="13.79" gradientTransform="translate(26.52 -9.3)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset=".5" class="irf8jsb_m"/><stop offset="1" class="c0xyygbvy"/></radialGradient></defs><path class="n_fkg2_4p"/><path class="zpri73opd"/><g transform="translate(-1 -1.02)"><ellipse fill="url(#SVGAan5vVoI)" class="ufcfqib_j"/><ellipse class="vnu_pfb5m"/><path class="f4f7zg3pt"/><path class="keoz7j0vd"/></g>`,
		"fallback": "vscode-icons:folder-type-php-opened",
	});
}

export default Component;
