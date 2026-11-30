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
		"content": `<style>.je88fybkx {
  d: path("M7 2H17C18.6569 2 20 3.3431 20 5V15C20 16.6569 18.6569 18 17 18H7C5.3431 18 4 16.6569 4 15V5C4 3.3431 5.3431 2 7 2ZM9 6H15C15.5523 6 16 6.4477 16 7V9C16 9.5523 15.5523 10 15 10H9C8.4477 10 8 9.5523 8 9V7C8 6.4477 8.4477 6 9 6ZM12 14H16M7 22H17");
}

.kkx3jtbqj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 1H17C19.2092 1 21 2.7908 21 5V15C21 17.2092 19.2092 19 17 19H7C4.7908 19 3 17.2092 3 15V5C3 2.7908 4.7908 1 7 1Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w1svyhk7r {
  fill: currentColor;
  d: path("M9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="kkx3jtbqj"/><path class="je88fybkx"/><path class="w1svyhk7r"/></g>`,
		"fallback": "keyline-icons:computer-classic-two-tone",
	});
}

export default Component;
