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
		"content": `<style>.o6xbn4m7o {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.6392 18.785L4.3396 18.4279C2.8283 16.6269 2 14.351 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12C22 14.351 21.1717 16.6269 19.6604 18.4279L19.3608 18.785M14.4 17.2C14.7895 17.7193 15 18.3509 15 19C15 20.6569 13.6569 22 12 22C10.3431 22 9 20.6569 9 19C9 18.3509 9.2105 17.7193 9.6 17.2L12 14L14.4 17.2ZM12.1 10.4L15.7929 6.7071");
}
</style><path class="o6xbn4m7o"/>`,
		"fallback": "keyline-icons:water-meter-sharp",
	});
}

export default Component;
