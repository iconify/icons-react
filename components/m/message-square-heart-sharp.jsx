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
		"content": `<style>.gzqiqxihz {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 17L7 17L3 21L3 3ZM12 13C10.4357 11.7011 8.5714 10.5834 8.5714 8.9167C8.5714 7.8581 9.4924 7 10.6286 7C11.1429 7 11.6031 7.182 12 7.5C12.3969 7.182 12.8571 7 13.3714 7C14.5076 7 15.4286 7.8581 15.4286 8.9167C15.4286 10.5834 13.5643 11.7011 12 13Z");
}
</style><path class="gzqiqxihz"/>`,
		"fallback": "keyline-icons:message-square-heart-sharp",
	});
}

export default Component;
