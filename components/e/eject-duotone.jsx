import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.asiyx6b6t {
  d: path("M4 20L20 20");
}

.fxw6_zb9b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 17C4.8436 17 3.7902 16.3354 3.2923 15.2916L3.2924 15.2917C2.7943 14.2479 2.9408 13.011 3.6684 12.1123L10.4456 3.7416L10.4455 3.7416C10.8253 3.2724 11.3966 3 12 3C12.6034 3 13.1747 3.2724 13.5545 3.7416L13.5544 3.7416L20.3316 12.1123C21.0592 13.011 21.2057 14.2479 20.7076 15.2917L20.7077 15.2916C20.2098 16.3354 19.1564 17 18 17L6 17Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fxw6_zb9b"/><path class="asiyx6b6t"/></g>`,
		"fallback": "keyline-icons:eject-duotone",
	});
}

export default Component;
