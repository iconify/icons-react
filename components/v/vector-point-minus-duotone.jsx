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
		"content": `<style>.gl773olsu {
  d: path("M16 19L22 19");
}

.k9r6mlbzj {
  stroke-opacity: 0.4;
  d: path("M2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5");
}

.nnlt6qb5d {
  fill: currentColor;
  d: path("M9 7L13 7C14.1046 7 15 7.8954 15 9L15 13C15 14.1046 14.1046 15 13 15L9 15C7.8954 15 7 14.1046 7 13L7 9C7 7.8954 7.8954 7 9 7Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="k9r6mlbzj"/><path class="nnlt6qb5d"/><path class="gl773olsu"/></g>`,
		"fallback": "keyline-icons:vector-point-minus-duotone",
	});
}

export default Component;
