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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ub7icdbxq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.8809 2.6159C7.0361 2.243 7.4003 2 7.8042 2L18.0721 2C18.4838 2 18.8535 2.2524 19.0034 2.6358L22.9293 12.6758C22.9747 12.7919 22.998 12.9154 22.998 13.04C22.998 13.3076 22.8908 13.5639 22.7003 13.7519L14.6341 21.7102C14.447 21.8948 14.1947 21.9983 13.9318 21.9983C13.8225 21.9983 13.7139 21.9804 13.6103 21.9452L1.6801 17.8948C1.2745 17.7571 1.0016 17.3763 1.0016 16.9479C1.0016 16.8161 1.0277 16.6855 1.0783 16.5638Z");
  stroke: none;
}

.vg93l3bwl {
  d: path("M7.8042 3L18.0721 3L21.998 13.04L13.9318 20.9983L2.0016 16.9479L7.8042 3ZM12 11.5L7.8042 3M12 11.5L18.0721 3M12 11.5L21.998 13.04M12 11.5L13.9318 20.9983M12 11.5L2.0016 16.9479");
}
</style><g class="gp_8x1bzb"><path class="ub7icdbxq"/><path class="vg93l3bwl"/></g>`,
		"fallback": "keyline-icons:mesh-triangles-sharp-two-tone",
	});
}

export default Component;
