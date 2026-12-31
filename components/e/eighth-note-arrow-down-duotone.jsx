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
		"content": `<style>.kzo0zdb4y {
  d: path("M18 15L18 21M15 18L18 21L21 18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qhrugebnj {
  stroke-opacity: 0.4;
  d: path("M9 18L9 4C9 3.4477 9.4477 3 10 3C10.2652 3 10.5196 3.1054 10.7071 3.2929L14.1213 6.7071C14.6839 7.2697 15 8.0328 15 8.8284L15 11");
}

.tfqar0b9x {
  fill: currentColor;
  d: path("M10 18C10 20.2091 8.2091 22 6 22C3.7909 22 2 20.2091 2 18C2 15.7909 3.7909 14 6 14C8.2091 14 10 15.7909 10 18Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="qhrugebnj"/><path class="tfqar0b9x"/><path class="kzo0zdb4y"/></g>`,
		"fallback": "keyline-icons:eighth-note-arrow-down-duotone",
	});
}

export default Component;
