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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.igrh3b3gg {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M21.7071 21.7071C21.5261 21.8881 21.2761 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 9L9 9ZM6.1592 6.1592L5.8229 7L2 7L2 3C2 2.7239 2.1119 2.4739 2.2929 2.2929ZM12.6569 9L22 9L22 18.3431ZM8.7427 5.0858L9.4285 3.3714L9.977 2L12 2L12.3229 2L12.0715 2.6286L10.4183 6.7614ZM5.6569 2L7.8229 2L7.5715 2.6286L7.2041 3.5472ZM14.477 2L16.8229 2L16.5715 2.6286L14.8229 7L12.4771 7L13.9285 3.3714ZM18.977 2L21 2C21.5523 2 22 2.4477 22 3L22 7L16.9771 7L18.4285 3.3714Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="igrh3b3gg"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:clapperboard-off-sharp-fill",
	});
}

export default Component;
