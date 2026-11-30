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
		"content": `<style>.f9pyoob8v {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M7 1H17C19.2092 1 21 2.7908 21 5V15C21 17.2092 19.2092 19 17 19H7C4.7908 19 3 17.2092 3 15V5C3 2.7908 4.7908 1 7 1ZM9 5C7.8954 5 7 5.8954 7 7V9C7 10.1046 7.8954 11 9 11H15C16.1046 11 17 10.1046 17 9V7C17 5.8954 16.1046 5 15 5ZM9 14C9 13.4477 8.5523 13 8 13C7.4477 13 7 13.4477 7 14C7 14.5523 7.4477 15 8 15C8.5523 15 9 14.5523 9 14ZM12 13C11.4477 13 11 13.4477 11 14C11 14.5523 11.4477 15 12 15H16C16.5523 15 17 14.5523 17 14C17 13.4477 16.5523 13 16 13Z");
  stroke: none;
}

.k8gt8ib7o {
  d: path("M7 22H17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="f9pyoob8v"/><path class="k8gt8ib7o"/></g>`,
		"fallback": "keyline-icons:computer-classic-fill",
	});
}

export default Component;
