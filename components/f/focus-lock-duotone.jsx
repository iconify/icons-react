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

.s-_3y1_8e {
  stroke-opacity: 0.4;
  d: path("M3 8L3 6C3 4.3431 4.3431 3 6 3L8 3M16 3L18 3C19.6569 3 21 4.3431 21 6L21 8M21 16L21 18C21 19.6569 19.6569 21 18 21L16 21M8 21L6 21C4.3431 21 3 19.6569 3 18L3 16");
}

.urg1bur5n {
  d: path("M9.5 11L9.5 9.5C9.5 8.1193 10.6193 7 12 7C13.3807 7 14.5 8.1193 14.5 9.5L14.5 11");
}

.zs8pmjp9w {
  fill: currentColor;
  d: path("M12 10L14 10C15.6569 10 17 11.3431 17 13L17 15C17 16.6569 15.6569 18 14 18L10 18C8.3431 18 7 16.6569 7 15L7 13C7 11.3431 8.3431 10 10 10L12 10Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="s-_3y1_8e"/><path class="zs8pmjp9w"/><path class="urg1bur5n"/></g>`,
		"fallback": "keyline-icons:focus-lock-duotone",
	});
}

export default Component;
