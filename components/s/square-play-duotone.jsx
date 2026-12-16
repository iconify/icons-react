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

.u4yt2i7xs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.790861 3.790861 2 6 2L18 2C20.209139 2 22 3.790861 22 6L22 18C22 20.209139 20.209139 22 18 22L6 22C3.790861 22 2 20.209139 2 18Z");
  stroke: none;
}

.z1fax5bxz {
  d: path("M8.4627 9.1055C8.4627 8.3201 9.3267 7.8413 9.9927 8.2575L15.3023 11.576C15.6156 11.7718 15.6156 12.2282 15.3023 12.424L9.9927 15.7425C9.3267 16.1587 8.4627 15.6799 8.4627 14.8945Z");
}
</style><g class="nrj6p8qat"><path class="u4yt2i7xs"/><path class="z1fax5bxz"/></g>`,
		"fallback": "keyline-icons:square-play-duotone",
	});
}

export default Component;
