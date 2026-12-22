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
		"content": `<style>.mh8nqjbsx {
  d: path("m3 9l6-6m2 10l6-6m-2 14l6-6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sef7m6heo {
  stroke-opacity: 0.4;
  d: path("M5 3h4v4m4 0h4v4m0 4h4v4");
}
</style><g class="nrj6p8qat"><path class="sef7m6heo"/><path class="mh8nqjbsx"/></g>`,
		"fallback": "coolicons:parallel-duocolor-sharp",
	});
}

export default Component;
