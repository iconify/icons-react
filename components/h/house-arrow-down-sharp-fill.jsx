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
		"content": `<style>.e3-nmlb2b {
  d: path("M19 1L19 8M15.7071 4.7071L19 8L22.2929 4.7071");
}

.ftwo4el2i {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11.3857 3.207C11.7469 2.926 12.253 2.926 12.6142 3.207L13 3.5068L13 11L21 11L21 22C20.9998 22.5521 20.5521 23 20 23L16 23L16 19C16 16.7909 14.2091 15 12 15C9.7909 15 8 16.7909 8 19L8 23L4 23C3.4478 23 3.0002 22.5521 3 22L3 12.2666L2.2285 12.8672L1 11.2891Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="ftwo4el2i"/><path class="e3-nmlb2b"/></g>`,
		"fallback": "keyline-icons:house-arrow-down-sharp-fill",
	});
}

export default Component;
