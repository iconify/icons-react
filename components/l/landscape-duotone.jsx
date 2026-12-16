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
		"content": `<style>.axpjqzgmd {
  d: path("M12 7C13.6569 7 15 8.3431 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7ZM7.101 19C7.5762 16.672 9.624 15 12 15C14.376 15 16.4238 16.672 16.899 19L7.101 19Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.orndxjbgl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M1 8C1 5.2386 3.2386 3 6 3L18 3C20.7614 3 23 5.2386 23 8L23 16C23 18.7614 20.7614 21 18 21L6 21C3.2386 21 1 18.7614 1 16L1 8Z");
}
</style><g class="cuyn6tgcc"><path class="orndxjbgl"/><path class="axpjqzgmd"/></g>`,
		"fallback": "keyline-icons:landscape-duotone",
	});
}

export default Component;
