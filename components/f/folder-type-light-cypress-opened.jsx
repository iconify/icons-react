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
		"content": `<style>.cxqk8zbds {
  stop-color: var(--svg-color--58d09e, #58d09e);
}

.dhrkodyyl {
  fill: var(--svg-color--fafafa, #fafafa);
  d: path("M19.57 9.95a10 10 0 0 1 10.33 9.62a10 10 0 0 1-9.61 10.32a9.98 9.98 0 0 1-.73-19.95");
}

.eo503dbzm {
  fill: var(--svg-color--58d09e, #58d09e);
  d: path("M10.59 22.46a10 10 0 0 1-.36-2.55c0-3.94 2.5-7.55 6.22-8.97l.5 1.25a8.3 8.3 0 0 0-5.36 7.72a8 8 0 0 0 .3 2.2z");
}

.f_atytb4j {
  d: path("M17.02 17.95c.79 0 1.43.41 1.75 1.14l.03.05l1.32-.44l-.03-.07a3.25 3.25 0 0 0-3.07-2q-1.45 0-2.41.95q-.98.95-.98 2.35t.97 2.35t2.42.94c1.38 0 2.56-.76 3.07-2l.03-.06l-1.32-.45l-.03.06c-.3.71-.95 1.14-1.75 1.14a2 2 0 0 1-1.37-.56a2 2 0 0 1-.57-1.43a2 2 0 0 1 .56-1.42a2 2 0 0 1 1.37-.56");
}

.i7o1pw78g {
  d: path("m21.1 27.12l-.32.8a.4.4 0 0 1-.39.27h-.33a8.4 8.4 0 0 1-8.16-6.45l-1.32.3a9.7 9.7 0 0 0 3.37 5.36a9.8 9.8 0 0 0 6.1 2.13h.41a1.8 1.8 0 0 0 1.57-1.1l.43-1.04Z");
}

.l2k064n6d {
  stop-color: var(--svg-color--d2d2d2, #d2d2d2);
  stop-opacity: 0;
}

.lsiybxy0c {
  d: path("m25.28 16.75l-1.88 4.72l-1.9-4.72h-1.54l2.65 6.44l-1.88 4.54l1.35.27l4.66-11.25z");
}

.q0yvg6avh {
  fill: var(--svg-color--2c9a6a, #2c9a6a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.scwv6xbbv {
  fill: var(--svg-color--58d09e, #58d09e);
  d: path("M16.39 10.97a10 10 0 0 1 2.53-.6a9.8 9.8 0 0 1 9.65 5.2l-1.2.6a8.4 8.4 0 0 0-8.31-4.47a8 8 0 0 0-2.17.52z");
}

.tzmuyntva {
  d: path("M24.5 26.99a8.3 8.3 0 0 0 2.92-10.85l1.2-.62a9.6 9.6 0 0 1-3.4 12.6z");
}

.u537mcbpb {
  fill: var(--svg-color--2c9a6a, #2c9a6a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><defs><linearGradient id="SVGpPWQtdkC" x2="1" y1="500.09" y2="500.09" gradientTransform="rotate(-76.52 -3903.8 3088.52)scale(-12.39205 12.39205)" gradientUnits="userSpaceOnUse"><stop offset="0" class="cxqk8zbds"/><stop offset="1" class="l2k064n6d"/></linearGradient><linearGradient id="SVGZY284dkX" x2="1" y1="500.04" y2="500.04" gradientTransform="rotate(210.83 -779.16 2869.68)scale(-11.437 11.437)" gradientUnits="userSpaceOnUse"><stop offset="0" class="cxqk8zbds"/><stop offset="1"/></linearGradient></defs><path class="q0yvg6avh"/><path class="u537mcbpb"/><path class="dhrkodyyl"/><path class="lsiybxy0c"/><path class="f_atytb4j"/><path class="eo503dbzm"/><path class="scwv6xbbv"/><path fill="url(#SVGpPWQtdkC)" transform="translate(-.12 -.08)" class="tzmuyntva"/><path fill="url(#SVGZY284dkX)" transform="translate(-.12 -.08)" class="i7o1pw78g"/>`,
		"fallback": "vscode-icons:folder-type-light-cypress-opened",
	});
}

export default Component;
