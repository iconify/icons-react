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

.i4eke39gd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.8723 10.8723C10.9559 11.2347 11 11.6122 11 12C11 14.7614 8.7614 17 6 17C3.2386 17 1 14.7614 1 12C1 9.2386 3.2386 7 6 7C6.3878 7 6.7653 7.0441 7.1277 7.1277ZM13.4918 9.8349C14.2988 8.1577 16.0142 7 18 7C20.7614 7 23 9.2386 23 12C23 13.9858 21.8423 15.7012 20.1651 16.5082Z");
  stroke: none;
}

.y6tsaib0x {
  d: path("M10 12C10 14.2091 8.2091 16 6 16C3.7909 16 2 14.2091 2 12C2 9.7909 3.7909 8 6 8C8.2091 8 10 9.7909 10 12ZM6 16L16 16M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path class="i4eke39gd"/><path class="y6tsaib0x"/></g>`,
		"fallback": "keyline-icons:voicemail-off-sharp-two-tone",
	});
}

export default Component;
