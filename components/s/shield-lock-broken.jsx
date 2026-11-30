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
		"content": `<style>.ds70x4t4n {
  d: path("M3 10.4167C3 7.2191 3 5.6203 3.3775 5.0824C3.75491 4.54463 5.25757 4.03025 8.26269 3.00155L8.2649 3.0008L8.8377 2.8047C10.405 2.2682 11.1886 2 12 2C12.8114 2 13.595 2.2682 15.1623 2.8047L15.7351 3.0008L15.7373 3.00155C18.7424 4.03025 20.2451 4.54463 20.6225 5.0824C21 5.6203 21 7.2191 21 10.4167V11.9914C21 14.4963 20.1632 16.4284 19 17.9041");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.i83jvdp6t {
  d: path("M10.0615 10.966V10.3198C10.0615 9.24923 10.9294 8.38123 12.0001 8.38123C13.0707 8.38123 13.9386 9.24923 13.9386 10.3198V10.966");
}

.kigw_wbjb {
  d: path("M3.19238 14C4.04988 18.2984 7.57598 20.5129 9.89818 21.5273C10.6196 21.8424 10.9803 22 11.9996 22C13.0189 22 13.3796 21.8424 14.101 21.5273C14.6792 21.2747 15.332 20.9478 15.9996 20.5328");
}

.rqfr7vbsy {
  d: path("M10.7072 14.8433H13.2919C14.2057 14.8433 14.6626 14.8433 14.9465 14.5594C15.2304 14.2755 15.2304 13.8186 15.2304 12.9047C15.2304 11.9909 15.2304 11.534 14.9465 11.2501C14.6626 10.9662 14.2057 10.9662 13.2919 10.9662H10.7072C9.79325 10.9662 9.33635 10.9662 9.05245 11.2501C8.76855 11.534 8.76855 11.9909 8.76855 12.9047C8.76855 13.8186 8.76855 14.2755 9.05245 14.5594C9.33635 14.8433 9.79325 14.8433 10.7072 14.8433Z");
}
</style><g class="hntgybcog"><path class="ds70x4t4n"/><path class="kigw_wbjb"/><path class="rqfr7vbsy"/><path class="i83jvdp6t"/></g>`,
		"fallback": "solar:shield-lock-broken",
	});
}

export default Component;
