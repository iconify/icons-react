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
		"content": `<style>.c31lf-bvn {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 2C6.3431 2 5 3.3432 5 5L5 19C5 20.6569 6.3431 22 8 22L10 22L10 16C10 14.3431 11.3432 13 13 13L19 13L19 5C19 3.3432 17.6568 2 16 2ZM13.5 5C14.0523 5 14.5 5.4477 14.5 6C14.5 6.5523 14.0523 7 13.5 7L10.5 7C9.9477 7 9.5 6.5523 9.5 6C9.5 5.4477 9.9477 5 10.5 5Z");
  stroke: none;
}

.j2qkplb8f {
  d: path("M19 12L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 20.2091 6.7909 22 9 22M18 18.5C18 19.8807 16.8807 21 15.5 21C14.1193 21 13 19.8807 13 18.5C13 17.1193 14.1193 16 15.5 16C16.8807 16 18 17.1193 18 18.5ZM17.5 20.5L19 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="c31lf-bvn"/><path class="j2qkplb8f"/></g>`,
		"fallback": "keyline-icons:smartphone-search-fill",
	});
}

export default Component;
