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
		"content": `<style>.a5q7k9bof {
  d: path("M19 18.5C19 19.8807 17.8807 21 16.5 21C15.1193 21 14 19.8807 14 18.5C14 17.1193 15.1193 16 16.5 16C17.8807 16 19 17.1193 19 18.5ZM18.5 20.5L20 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xs9kdzbsx {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M10 23L7 23C4.7909 23 3 21.2091 3 19L3 7C3.0002 5.1223 4.306 3.4972 6.1396 3.0928C6.5354 1.8466 7.6925 1.0001 9 1L15 1C16.3075 1.0001 17.4646 1.8466 17.8604 3.0928C19.694 3.4972 20.9998 5.1223 21 7L21 12C21 12.5523 20.5523 13 20 13L14 13C12.3431 13 11 14.3431 11 16L11 22C11 22.5523 10.5523 23 10 23ZM8 4L8 5C8 5.5523 8.4477 6 9 6L15 6C15.5523 6 16 5.5523 16 5L16 4C16 3.4477 15.5523 3 15 3L9 3C8.4477 3 8 3.4477 8 4Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="xs9kdzbsx"/><path class="a5q7k9bof"/></g>`,
		"fallback": "keyline-icons:clipboard-search-fill",
	});
}

export default Component;
