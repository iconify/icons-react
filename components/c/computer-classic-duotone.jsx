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
		"content": `<style>.kkx3jtbqj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 1H17C19.2092 1 21 2.7908 21 5V15C21 17.2092 19.2092 19 17 19H7C4.7908 19 3 17.2092 3 15V5C3 2.7908 4.7908 1 7 1Z");
  stroke: none;
}

.n4kqv6boe {
  fill: currentColor;
  d: path("M9 5H15C16.1046 5 17 5.8954 17 7V9C17 10.1046 16.1046 11 15 11H9C7.8954 11 7 10.1046 7 9V7C7 5.8954 7.8954 5 9 5ZM9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nzcxtun0q {
  d: path("M12 14H16M7 22H17");
}
</style><g class="nrj6p8qat"><path class="kkx3jtbqj"/><path class="n4kqv6boe"/><path class="nzcxtun0q"/></g>`,
		"fallback": "keyline-icons:computer-classic-duotone",
	});
}

export default Component;
