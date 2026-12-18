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
		"content": `<style>.a9swe9sgn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 5C3 2.7909 4.7909 1 7 1L17 1C19.2091 1 21 2.7909 21 5L21 20.9983C21 22.5807 19.2495 23.532 17.9185 22.6807L12.2704 19.6926C12.1057 19.5867 11.8943 19.5867 11.7296 19.6926L6.0815 22.6807C4.7505 23.532 3 22.5807 3 20.9983Z");
  stroke: none;
}

.fjo3z8f3o {
  d: path("M12 14C10.175 12.4846 8 11.1806 8 9.2361C8 8.0011 9.0745 7 10.4 7C11 7 11.537 7.2123 12 7.5833C12.463 7.2123 13 7 13.6 7C14.9255 7 16 8.0011 16 9.2361C16 11.1806 13.825 12.4846 12 14Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a9swe9sgn"/><path class="fjo3z8f3o"/></g>`,
		"fallback": "keyline-icons:bookmark-heart-duotone",
	});
}

export default Component;
