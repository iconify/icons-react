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
		"content": `<style>.dzhmcow5g {
  d: path("M1.1961 7.1608L12 5L22.8167 2.9831M12 5L12 15M8 10L16 10C17.6569 10 19 11.3431 19 13L19 15L19 18C19 19.6569 17.6569 21 16 21L8 21C6.3431 21 5 19.6569 5 18L5 15L5 13C5 11.3431 6.3431 10 8 10ZM5 15L12 15L19 15");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pk3pc9l-e {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 9L16 9C18.2092 9 20 10.7908 20 13L20 15L20 18C20 20.2092 18.2092 22 16 22L8 22C5.7908 22 4 20.2092 4 18L4 15L4 13C4 10.7908 5.7908 9 8 9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="pk3pc9l-e"/><path class="dzhmcow5g"/></g>`,
		"fallback": "keyline-icons:cable-car-sharp-two-tone",
	});
}

export default Component;
