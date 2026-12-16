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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qo2ob-6fk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L10 12C10.5523 12 11 11.5523 11 11L11 5Z");
  stroke: none;
}

.xo7zixlll {
  d: path("M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9M12 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 13M11.5 14C12.6046 14 13.5 14.8954 13.5 16C13.5 17.1046 12.6046 18 11.5 18C10.3954 18 9.5 17.1046 9.5 16C9.5 14.8954 10.3954 14 11.5 14ZM13.5 16L13.5 9L17.5 11L17.5 13");
}
</style><g class="nrj6p8qat"><path class="qo2ob-6fk"/><path class="xo7zixlll"/></g>`,
		"fallback": "keyline-icons:text-to-music-two-tone",
	});
}

export default Component;
