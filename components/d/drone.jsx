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
		"content": `<style>.ff2wrfbzu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 4.5C7 5.8807 5.8807 7 4.5 7C3.1193 7 2 5.8807 2 4.5C2 3.1193 3.1193 2 4.5 2C5.8807 2 7 3.1193 7 4.5ZM22 4.5C22 5.8807 20.8807 7 19.5 7C18.1193 7 17 5.8807 17 4.5C17 3.1193 18.1193 2 19.5 2C20.8807 2 22 3.1193 22 4.5ZM22 19.5C22 20.8807 20.8807 22 19.5 22C18.1193 22 17 20.8807 17 19.5C17 18.1193 18.1193 17 19.5 17C20.8807 17 22 18.1193 22 19.5ZM7 19.5C7 20.8807 5.8807 22 4.5 22C3.1193 22 2 20.8807 2 19.5C2 18.1193 3.1193 17 4.5 17C5.8807 17 7 18.1193 7 19.5ZM6.2678 6.2678L9.4985 9.4985M17.7322 6.2678L14.5015 9.4985M17.7322 17.7322L14.5015 14.5015M6.2678 17.7322L9.4985 14.5015M9.5 9.5C9.5 8.1193 10.6193 7 12 7C13.3807 7 14.5 8.1193 14.5 9.5L14.5 14.5C14.5 15.8807 13.3807 17 12 17C10.6193 17 9.5 15.8807 9.5 14.5Z");
}
</style><path class="ff2wrfbzu"/>`,
		"fallback": "keyline-icons:drone",
	});
}

export default Component;
