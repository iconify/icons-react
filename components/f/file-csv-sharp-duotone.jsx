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

.i3v7o9kiv {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.4313 16.3894L6.326 16.2068C5.8925 15.455 5.0081 15.0884 4.1701 15.313C3.332 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.332 21.9599 4.1701 22.1846C5.0081 22.4093 5.8925 22.0426 6.326 21.2908L6.4313 21.1082M13.9603 16.6668L13.9128 16.5318C13.6259 15.7158 12.8591 15.2488 11.9973 15.2488C10.9436 15.2488 10.0809 16.0658 10.0809 17.1158C10.0809 19.5658 13.9128 17.9318 13.9128 20.3818C13.9128 21.4318 13.051 22.2488 11.9973 22.2488C11.1346 22.2488 10.3678 21.7818 10.0809 20.9658L10.0334 20.8308M17.3812 15.1333L19.3289 22.2488L21.2766 15.1333");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="i3v7o9kiv"/></g>`,
		"fallback": "keyline-icons:file-csv-sharp-duotone",
	});
}

export default Component;
