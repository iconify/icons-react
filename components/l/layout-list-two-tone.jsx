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
		"content": `<style>.aor9glp2l {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 4C2 2.8954 2.8954 2 4 2L8 2C9.1046 2 10 2.8954 10 4L10 8C10 9.1046 9.1046 10 8 10L4 10C2.8954 10 2 9.1046 2 8ZM2 16C2 14.8954 2.8954 14 4 14L8 14C9.1046 14 10 14.8954 10 16L10 20C10 21.1046 9.1046 22 8 22L4 22C2.8954 22 2 21.1046 2 20Z");
  stroke: none;
}

.j8khypzme {
  d: path("M3 4C3 3.4477 3.4477 3 4 3L8 3C8.5523 3 9 3.4477 9 4L9 8C9 8.5523 8.5523 9 8 9L4 9C3.4477 9 3 8.5523 3 8ZM3 16C3 15.4477 3.4477 15 4 15L8 15C8.5523 15 9 15.4477 9 16L9 20C9 20.5523 8.5523 21 8 21L4 21C3.4477 21 3 20.5523 3 20Z");
}

.l2pvoqbke {
  stroke-opacity: 0.4;
  d: path("M13 4L21 4M13 8L17 8M13 16L21 16M13 20L17 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="aor9glp2l"/><path class="l2pvoqbke"/><path class="j8khypzme"/></g>`,
		"fallback": "keyline-icons:layout-list-two-tone",
	});
}

export default Component;
