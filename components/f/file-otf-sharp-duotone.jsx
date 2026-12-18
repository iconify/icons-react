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
		"content": `<style>.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ov4x146gs {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M4.6666 15.25C5.7252 15.25 6.5833 16.1081 6.5833 17.1667L6.5833 20.3333C6.5833 21.3919 5.7252 22.25 4.6666 22.25C3.6081 22.25 2.75 21.3919 2.75 20.3333L2.75 17.1667C2.75 16.1081 3.6081 15.25 4.6666 15.25ZM9.3329 15.25L14.6661 15.25M11.9995 15.25L11.9995 23M22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="ov4x146gs"/></g>`,
		"fallback": "keyline-icons:file-otf-sharp-duotone",
	});
}

export default Component;
