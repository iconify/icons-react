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
		"content": `<style>.d__w18j9o {
  fill: currentColor;
  d: path("M2 15L22 15L22 21L2 21L2 15Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o-z1udtqp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 8L22 8L22 12L2 12L2 8Z");
  stroke: none;
}

.sgubn12qz {
  stroke-opacity: 0.4;
  d: path("M2 4L22 4");
}
</style><g class="gp_8x1bzb"><path class="sgubn12qz"/><path class="o-z1udtqp"/><path class="d__w18j9o"/></g>`,
		"fallback": "keyline-icons:line-weight-sharp-two-tone",
	});
}

export default Component;
