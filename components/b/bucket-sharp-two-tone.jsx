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
		"content": `<style>.fgjr-jhzx {
  d: path("M12 2C16.9706 2 21 3.3431 21 5C21 6.6569 16.9706 8 12 8C7.0294 8 3 6.6569 3 5C3 3.3431 7.0294 2 12 2ZM3 5L5.2 22L18.8 22L21 5M1.8483 8.7572L2 9C3.7117 11.7392 6.1286 13.9262 8.5999 16L15.4001 16C17.8714 13.9262 20.2883 11.7392 22 9L22.1517 8.7572");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q1-x2qbfs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.0883 3.0468C2.4938 3.5154 2 4.1805 2 5C2 5.0429 2.0028 5.0858 2.0083 5.1283L4.2083 22.1283C4.2728 22.6269 4.6973 23 5.2 23L18.8 23C19.3027 23 19.7272 22.6269 19.7917 22.1283L21.9917 5.1283C21.9972 5.0858 22 5.0429 22 5C22 4.1805 21.5062 3.5154 20.9117 3.0468C20.3172 2.5783 19.5669 2.2255 18.6802 1.93C17.7935 1.6344 16.7694 1.4044 15.6428 1.2455C14.5162 1.0867 13.2877 1 12 1C10.7123 1 9.4838 1.0867 8.3572 1.2455C7.2306 1.4044 6.2065 1.6344 5.3198 1.93C4.4331 2.2255 3.6828 2.5783 3.0883 3.0468Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="q1-x2qbfs"/><path class="fgjr-jhzx"/></g>`,
		"fallback": "keyline-icons:bucket-sharp-two-tone",
	});
}

export default Component;
