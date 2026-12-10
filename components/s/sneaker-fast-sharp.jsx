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
		"content": `<style>.daewmacdy {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1 3L9 3M1 7L6 7M9.56 6.68L12.386 9.69M18.562 14.4L15.125 12.12L14.099 11.44C13.969 11.35 13.849 11.25 13.741 11.13L12.386 9.69M18.562 14.4L19.414 14.97C21.022 16.04 21.999 17.92 21.999 19.93C21.999 20.52 21.551 21 20.999 21H6.821L2 20.78L2.268 16.15L2.774 11.31L7.833 12.38L12.386 9.69M15.125 12.12L12.595 14.86M2.268 16.15C3.785 16.33 6.821 17.55 6.821 21M18.562 14.4L16.643 16.47");
}
</style><path class="daewmacdy"/>`,
		"fallback": "keyline-icons:sneaker-fast-sharp",
	});
}

export default Component;
