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
		"content": `<style>.slau0pfto {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6L12 12L17 12M12 2C17.5228 2 22 6.4772 22 12C22 17.5228 17.5228 22 12 22C9.017 22 6.1897 20.6683 4.29 18.3684M2.18 13.8887C2.0603 13.2662 2 12.6338 2 12C2 11.3662 2.0603 10.7338 2.18 10.1113M4.29 5.6316C5.0992 4.652 6.0876 3.8356 7.2024 3.226");
}
</style><path class="slau0pfto"/>`,
		"fallback": "keyline-icons:clock-fading-fill",
	});
}

export default Component;
