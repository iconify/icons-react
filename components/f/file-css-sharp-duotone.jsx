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

.ev2g7nb_b {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.4313 16.3894L6.326 16.2068C5.8926 15.455 5.0082 15.0884 4.1701 15.313C3.3321 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.3321 21.9599 4.1701 22.1846C5.0082 22.4093 5.8926 22.0426 6.326 21.2908L6.4313 21.1082M13.9605 16.6668L13.913 16.5318C13.6261 15.7158 12.8593 15.2488 11.9975 15.2488C10.9438 15.2488 10.081 16.0658 10.081 17.1158C10.081 19.5658 13.913 17.9318 13.913 20.3818C13.913 21.4318 13.0512 22.2488 11.9975 22.2488C11.1347 22.2488 10.3679 21.7818 10.081 20.9658L10.0335 20.8308M21.2925 16.6668L21.245 16.5318C20.9581 15.7158 20.1913 15.2488 19.3295 15.2488C18.2758 15.2488 17.413 16.0658 17.413 17.1158C17.413 19.5658 21.245 17.9318 21.245 20.3818C21.245 21.4318 20.3832 22.2488 19.3295 22.2488C18.4668 22.2488 17.701 21.7818 17.413 20.9658L17.3653 20.8305");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="ev2g7nb_b"/></g>`,
		"fallback": "keyline-icons:file-css-sharp-duotone",
	});
}

export default Component;
