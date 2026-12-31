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

.r5e6edq9j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.8285 14.8284L9.3934 20.2635C9.2059 20.451 8.9515 20.5564 8.6863 20.5564C8.4211 20.5564 8.1667 20.451 7.9792 20.2635L6.565 18.8493L3.4142 22L2 20.5858L5.1507 17.435L3.7365 16.0208C3.549 15.8333 3.4436 15.5789 3.4436 15.3137C3.4436 15.0485 3.549 14.7941 3.7365 14.6066L9.1716 9.1716ZM11 7.3431L12.5147 5.8284L11.5147 4.8284L12.9289 3.4142L16.0502 6.5355L17.4645 5.1213L15.7574 3.4142L17.1716 2L22 6.8284L20.5858 8.2426L18.8787 6.5355L17.4645 7.9498L20.5858 11.0711L19.1716 12.4853L18.1716 11.4853L16.6569 13Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="r5e6edq9j"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:syringe-off-sharp-duotone",
	});
}

export default Component;
