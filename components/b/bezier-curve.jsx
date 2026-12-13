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
		"content": `<style>.xfoh-zbau {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21L3 17C3 14.2386 5.2386 12 8 12L8.4142 12M15.5858 12L16 12C18.7614 12 21 9.7614 21 7L21 3M11.2929 8.7071C11.6834 8.3166 12.3166 8.3166 12.7071 8.7071L15.2929 11.2929C15.6834 11.6834 15.6834 12.3166 15.2929 12.7071L12.7071 15.2929C12.3166 15.6834 11.6834 15.6834 11.2929 15.2929L8.7071 12.7071C8.3166 12.3166 8.3166 11.6834 8.7071 11.2929L11.2929 8.7071Z");
}
</style><path class="xfoh-zbau"/>`,
		"fallback": "keyline-icons:bezier-curve",
	});
}

export default Component;
