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

.myuqdci6z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.1259 2.5144C11.5069 1.8285 12.4931 1.8285 12.8741 2.5144L22.8727 20.5144C23.243 21.1809 22.761 22 21.9986 22L2.0014 22C1.239 22 0.757 21.1809 1.1273 20.5144Z");
  stroke: none;
}

.uyoj1jkbt {
  d: path("M12 3L2 21L22 21L12 3ZM12.35 9.95L9.95 13.95L14.05 13.95L11.65 17.95");
}
</style><g class="gp_8x1bzb"><path class="myuqdci6z"/><path class="uyoj1jkbt"/></g>`,
		"fallback": "keyline-icons:triangle-zap-sharp-two-tone",
	});
}

export default Component;
