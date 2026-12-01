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
		"content": `<style>.a1fijubbw {
  fill: var(--svg-color--f20, #f20);
  d: path("M13.16 11.15h4.46v7.81h-4.46z");
}

.h1wjihbvg {
  fill: var(--svg-color--00a302, #00a302);
  d: path("M26.9 23.98h2.68v2.63H26.9zm-2.16 2.25h1.99v1.11h-2zm3.01.56h1.74v1.33h-1.74z");
}

.k31vfd09h {
  fill: var(--svg-color--f20, #f20);
  d: path("M24.74 15.4h2.63v2.63h-2.63z");
}

.khbb3bb_w {
  fill: var(--svg-color--00a302, #00a302);
  d: path("M17.95 11.15h6.42V23.5h-6.42z");
}

.l79w7kb1t {
  fill: var(--svg-color--00a302, #00a302);
  d: path("M22.75 23.79h1.62v3.56h-1.62z");
}

.mcfmi5vdr {
  fill: var(--svg-color--f9ff16, #f9ff16);
  d: path("M22.75 27.56h4.84v.58h-4.84z");
}

.nep2cnb5n {
  fill: var(--svg-color--00a302, #00a302);
  d: path("M24.74 18.4h4.84v3.56h-4.84zm2.85-3h2v2.63h-2z");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q8lroc9br {
  fill: var(--svg-color--f9ff16, #f9ff16);
  d: path("M13.16 19.31h4.46v8.83h-4.46zm11.58-8.16h4.84v3.9h-4.84z");
}

.topdz7xaz {
  fill: var(--svg-color--f9ff16, #f9ff16);
  d: path("M26.9 26.76h.7v.58h-.7z");
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.v1rspmxlk {
  fill: var(--svg-color--f20, #f20);
  d: path("M27.6 22.14h1.98v1.59H27.6zm-2.86 0h2.63v1.59h-2.63zm0 1.84h1.99v2h-2z");
}

.vt_mg_jda {
  fill: var(--svg-color--ffebe3, #ffebe3);
  d: path("M12.88 10.87H29.9v17.58H12.88z");
}

.wnry5bbzz {
  fill: var(--svg-color--f20, #f20);
  d: path("M17.95 23.79h4.6v4.35h-4.6z");
}
</style><path class="tpo-93bpo"/><path class="of_frvb8m"/><path class="vt_mg_jda"/><path class="a1fijubbw"/><path class="khbb3bb_w"/><path class="q8lroc9br"/><path class="k31vfd09h"/><path class="nep2cnb5n"/><path class="wnry5bbzz"/><path class="l79w7kb1t"/><path class="mcfmi5vdr"/><path class="v1rspmxlk"/><path class="h1wjihbvg"/><path class="topdz7xaz"/>`,
		"fallback": "vscode-icons:folder-type-coverage-opened",
	});
}

export default Component;
