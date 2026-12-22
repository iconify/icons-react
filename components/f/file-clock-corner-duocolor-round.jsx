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

.v4l8xqbvq {
  stroke-opacity: 0.4;
  d: path("M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.zmvbt02ui {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h1.25M13 3l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="v4l8xqbvq"/><path class="zmvbt02ui"/></g>`,
		"fallback": "coolicons:file-clock-corner-duocolor-round",
	});
}

export default Component;
