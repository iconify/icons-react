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
		"content": `<style>.kd15u_tom {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353ZM12 14.5C10.175 12.9846 8 11.6806 8 9.7361C8 8.5011 9.0745 7.5 10.4 7.5C11 7.5 11.537 7.7123 12 8.0833C12.463 7.7123 13 7.5 13.6 7.5C14.9255 7.5 16 8.5011 16 9.7361C16 11.6806 13.825 12.9846 12 14.5Z");
}
</style><path class="kd15u_tom"/>`,
		"fallback": "keyline-icons:message-heart",
	});
}

export default Component;
