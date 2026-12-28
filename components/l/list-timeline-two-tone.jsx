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
		"content": `<style>.fftcwtbdh {
  stroke-opacity: 0.4;
  d: path("M12 3.5L22 3.5M12 7.5L18 7.5M12 16.5L22 16.5M12 20.5L18 20.5");
}

.g7e7xkbok {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 5.5C8 7.433 6.433 9 4.5 9C2.567 9 1 7.433 1 5.5C1 3.567 2.567 2 4.5 2C6.433 2 8 3.567 8 5.5ZM8 18.5C8 20.433 6.433 22 4.5 22C2.567 22 1 20.433 1 18.5C1 16.567 2.567 15 4.5 15C6.433 15 8 16.567 8 18.5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xe_0aysid {
  d: path("M4.5 3C5.8807 3 7 4.1193 7 5.5C7 6.8807 5.8807 8 4.5 8C3.1193 8 2 6.8807 2 5.5C2 4.1193 3.1193 3 4.5 3ZM4.5 16C5.8807 16 7 17.1193 7 18.5C7 19.8807 5.8807 21 4.5 21C3.1193 21 2 19.8807 2 18.5C2 17.1193 3.1193 16 4.5 16ZM4.5 8L4.5 16");
}
</style><g class="nrj6p8qat"><path class="g7e7xkbok"/><path class="fftcwtbdh"/><path class="xe_0aysid"/></g>`,
		"fallback": "keyline-icons:list-timeline-two-tone",
	});
}

export default Component;
