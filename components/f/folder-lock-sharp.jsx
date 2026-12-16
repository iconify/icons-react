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
		"content": `<style>.y-jt1tbzs {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 8.5M14 15L21 15L21 20L14 20L14 15ZM15.5 15L15.5 13C15.5 11.8954 16.3954 11 17.5 11C18.6046 11 19.5 11.8954 19.5 13L19.5 15");
}
</style><path class="y-jt1tbzs"/>`,
		"fallback": "keyline-icons:folder-lock-sharp",
	});
}

export default Component;
