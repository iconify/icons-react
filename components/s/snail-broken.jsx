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
		"content": `<style>.fvezvsbbz {
  d: path("M5.05071 6.82377C3.19251 7.91947 2.09961 10.0684 2.09961 12.55C2.09961 15.95 4.69961 17.95 8.29961 17.95H17.6996C20.0996 17.95 21.8996 16.25 21.8996 13.95C21.8996 12.05 20.3996 10.65 18.5996 10.65C16.9996 10.65 15.5996 11.65 14.4996 12.55C14.4996 9.05557 11.7672 6.22067 8.31451 6.05737");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.p9dzrabif {
  d: path("M8.19961 12.15C8.19961 11.35 8.89961 10.75 9.59961 10.75C10.5996 10.75 11.2996 11.55 11.2996 12.55C11.2996 13.95 10.0996 15.05 8.49961 15.05C6.49961 15.05 5.09961 13.55 5.09961 11.75C5.09961 9.74998 6.59961 8.34998 8.49961 8.34998");
}

.sfcrn0u6f {
  d: path("M17.9588 10.7026L17.0996 6.84998");
}

.sqqf2vbrd {
  d: path("M20.1133 11.007L21.3001 7.54999");
}
</style><g class="hntgybcog"><path class="fvezvsbbz"/><path class="p9dzrabif"/><path class="sfcrn0u6f"/><path class="sqqf2vbrd"/></g>`,
		"fallback": "solar:snail-broken",
	});
}

export default Component;
