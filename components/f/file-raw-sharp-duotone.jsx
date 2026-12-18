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

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}

.rwsog18in {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 23L1.75 15.25L3.8735 15.25C4.9943 15.25 5.9029 16.1589 5.9029 17.28C5.9029 18.4011 4.9943 19.31 3.8735 19.31L1.75 19.31M4.0344 19.31L6.0248 22.442M9.3787 22.3536L10.9786 15.25L11.9784 15.25L13.5781 22.3536M9.8039 20.466L13.153 20.466M17.0393 15.1594L18.1957 22.25L19.6495 17.7L21.103 22.25L22.2598 15.1594");
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="rwsog18in"/></g>`,
		"fallback": "keyline-icons:file-raw-sharp-duotone",
	});
}

export default Component;
