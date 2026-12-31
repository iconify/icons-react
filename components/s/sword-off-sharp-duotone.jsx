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

.pxbvfmb6g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.4749 14.4749L9.682 19.2678L11 20.5858L9.5858 22L6.5 18.9142L3.4142 22L2 20.5858L5.0858 17.5L2 14.4142L3.4142 13L4.7322 14.318L9.5251 9.5251ZM11.3535 7.6967L15.2803 3.77C15.3985 3.6518 15.5444 3.5651 15.7047 3.5179L20.7178 2.0403C20.8096 2.0132 20.9048 1.9995 21.0005 1.9995C21.5528 1.9995 22.0005 2.4472 22.0005 2.9995C22.0005 3.0952 21.9868 3.1904 21.9597 3.2822L20.4821 8.2953C20.4349 8.4556 20.3482 8.6015 20.23 8.7197L16.3033 12.6464Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="pxbvfmb6g"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:sword-off-sharp-duotone",
	});
}

export default Component;
