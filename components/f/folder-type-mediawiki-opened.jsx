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
		"content": `<style>.iira2hbfb {
  d: path("M33.6 14.8a17 17 0 0 0 3.12 11.14a11.5 11.5 0 0 0 6.85 4.3a3 3 0 0 0 2.39-.71a11.9 11.9 0 0 0 3.63-10.84c-1.25-7.54-6.19-12.43-12.4-17A32.5 32.5 0 0 0 33.6 14.8");
}

.la1q1sbut {
  stop-color: var(--svg-color--red, red);
}

.lbl3i2ruh {
  d: path("M1.92 2h28.16v28.16H1.92z");
}

.mh1dbxh3z {
  stop-color: var(--svg-color--0a00b2, #0a00b2);
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.pdqlw7e_q {
  stop-color: var(--svg-color--fffc00, #fffc00);
}

.pkg-rzb9j {
  fill: var(--svg-color--fff, #fff);
  fill-opacity: var(--svg-fill-opacity--0-65, 0.65);
}

.r_nsq-bbw {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.wai76whma {
  d: path("M25.12 20.23A17 17 0 0 0 31 30.2a11.5 11.5 0 0 0 7.74 2.38a3 3 0 0 0 2.12-1.3a11.9 11.9 0 0 0 .7-11.42c-3.16-6.95-9.2-10.4-16.37-13.2a32.5 32.5 0 0 0-.08 13.58");
}
</style><path class="r_nsq-bbw"/><path class="of_frvb8m"/><defs><linearGradient id="SVGHiYhQeHl" y1="1"><stop class="mh1dbxh3z"/><stop offset=".5" class="la1q1sbut"/><stop offset="1" class="pdqlw7e_q"/></linearGradient><mask id="SVGwwDenbNz"><g transform="translate(1.92 2)scale(.28157)" class="pkg-rzb9j"><g id="SVGWkLnPWrl"><path id="SVGQHhiAcYS" class="iira2hbfb"/><path class="wai76whma"/><g id="SVGyZitAbfz"><use href="#SVGQHhiAcYS" transform="rotate(-30 50 49.73)"/><use href="#SVGQHhiAcYS" transform="rotate(-45 50 49.73)"/></g><use href="#SVGyZitAbfz" transform="rotate(-30 50 49.73)"/><use href="#SVGyZitAbfz" transform="rotate(-60 50 49.73)"/></g><use href="#SVGWkLnPWrl" transform="rotate(120 50 49.73)"/><use href="#SVGWkLnPWrl" transform="rotate(240 50 49.73)"/></g></mask></defs><path fill="url(#SVGHiYhQeHl)" mask="url(#SVGwwDenbNz)" transform="translate(8.57 8.57)scale(.71429)" class="lbl3i2ruh"/>`,
		"fallback": "vscode-icons:folder-type-mediawiki-opened",
	});
}

export default Component;
