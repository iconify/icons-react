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
		"content": `<style>.dtp71o00l {
  d: path("M12 7.4L12 2L19.4817 4.6L12 7.4M12 6.4C13.3301 10.4936 18.0658 11.6484 22 13.4C21.2808 15.5503 19.2674 17 17 17C14.8518 17 12.8998 15.7507 12 13.8C11.1002 15.7507 9.1482 17 7 17C4.7326 17 2.7192 15.5503 2 13.4C5.9342 11.6484 10.6699 10.4936 12 6.4ZM4 16.0633L4 22L20 22L20 16.0633M9.6 16.3475C9.434 18.2446 9.167 20.1314 8.8 22M14.4 16.3475C14.566 18.2446 14.833 20.1314 15.2 22");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ucoqofnfp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.9373 8.8666C14.5215 8.5312 14.1563 8.1735 13.8458 7.7769L19.8322 5.5366C20.2269 5.3889 20.4866 5.0096 20.4816 4.5882C20.4766 4.1668 20.208 3.7937 19.81 3.6554L12.3283 1.0554C12.0225 0.9492 11.6842 0.9975 11.4205 1.1851C11.1567 1.3726 11 1.6763 11 2L11 6.2352C10.6146 7.324 9.9551 8.1467 9.0627 8.8666C8.1312 9.6179 6.9431 10.2335 5.6455 10.7999C4.3479 11.3663 2.9457 11.8843 1.5933 12.4865C1.1227 12.696 0.8882 13.2287 1.0516 13.7172C1.4318 14.8538 2.118 15.8269 3 16.5569L3 22C3 22.5523 3.4477 23 4 23L20 23C20.5523 23 21 22.5523 21 22L21 16.5569C21.882 15.8269 22.5682 14.8538 22.9484 13.7172C23.1118 13.2287 22.8773 12.696 22.4067 12.4865C21.0543 11.8843 19.6521 11.3663 18.3545 10.7999C17.0569 10.2335 15.8688 9.6179 14.9373 8.8666Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ucoqofnfp"/><path class="dtp71o00l"/></g>`,
		"fallback": "keyline-icons:tent-circus-sharp-two-tone",
	});
}

export default Component;
