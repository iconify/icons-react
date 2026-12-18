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
		"content": `<style>.c-79cibjf {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 23L10.0829 15.25L13.9161 22.25L13.9161 14.5M21.099 16.3906L20.9937 16.208C20.5601 15.4562 19.6755 15.0896 18.8372 15.3142C17.9989 15.5389 17.4162 16.2988 17.4167 17.1667L17.4167 20.3333C17.4167 21.3919 18.2748 22.25 19.3334 22.25C20.3919 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L19.2667 19.1");
}

.cqtvjc9vb {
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

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="c-79cibjf"/></g>`,
		"fallback": "keyline-icons:file-png-sharp-duotone",
	});
}

export default Component;
