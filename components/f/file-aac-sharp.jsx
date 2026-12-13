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

.ubc-gg-qu {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.7347 22.3478L4.1911 15.2488L5.2046 15.2488L6.6603 22.3477M3.0712 20.7088L6.3245 20.7088M10.1666 22.3478L11.623 15.2488L12.6365 15.2488L14.0922 22.3477M10.5031 20.7088L13.7564 20.7088M21.3525 16.3907L21.245 16.2068C20.8056 15.455 19.909 15.0884 19.0594 15.313C18.2098 15.5377 17.6193 16.2976 17.6198 17.1655L17.6198 20.3321C17.6193 21.2 18.2098 21.9599 19.0594 22.1846C19.909 22.4093 20.8056 22.0426 21.245 21.2908L21.3525 21.1069");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="ubc-gg-qu"/></g>`,
		"fallback": "keyline-icons:file-aac-sharp",
	});
}

export default Component;
