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

.tkinovbsj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M19.7072 19.7072C19.4642 19.9515 19.0977 20.0748 18.7094 19.9568L12 17.919L5.2906 19.9568C4.4505 20.212 3.7129 19.3381 4.1056 18.5528L8.9213 8.9213ZM10.1403 6.4834L11.1056 4.5528C11.4741 3.8157 12.5259 3.8157 12.8944 4.5528L17.5791 13.9222Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="tkinovbsj"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:navigation-off-sharp-duotone",
	});
}

export default Component;
