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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tbfi-tdfk {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 23L1.75 15.25L4.3455 19.59L6.9411 15.25L6.9411 23M12.5164 15.25C13.6632 15.25 14.5928 16.1799 14.5928 17.3269L14.5928 20.1731C14.5928 21.3201 13.6632 22.25 12.5164 22.25C11.3696 22.25 10.4399 21.3201 10.4399 20.1731L10.4399 17.3269C10.4399 16.1799 11.3696 15.25 12.5164 15.25ZM18.0562 15.1287L20.1686 22.25L22.281 15.1287");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="tbfi-tdfk"/></g>`,
		"fallback": "keyline-icons:file-mov-sharp",
	});
}

export default Component;
