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
		"content": `<style>.ec2jk3bsy {
  fill: currentColor;
  d: path("M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.par6t2byc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 7H6C5.4477 7 5 7.4477 5 8V14C5 14.5523 5.4477 15 6 15H11L12 7Z");
  stroke: none;
}

.u88mg2bly {
  d: path("M11 14L6 14L6 8L12 8L14.5 12L18 12M12 8L11 14L13 17.5L14.0179 22.8118M18 8L18 23M8.8913 17.5145L8 19L5.8504 22.4738");
}
</style><g class="gp_8x1bzb"><path class="par6t2byc"/><path class="u88mg2bly"/><path class="ec2jk3bsy"/></g>`,
		"fallback": "keyline-icons:person-hiking-sharp-two-tone",
	});
}

export default Component;
