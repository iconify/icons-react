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
		"content": `<style>.dvlmj1b0i {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 21L3 21L3 3ZM12 15C12 16.1046 11.1046 17 10 17C8.8954 17 8 16.1046 8 15C8 13.8954 8.8954 13 10 13C11.1046 13 12 13.8954 12 15ZM12 15L12 8C12 7.4477 12.4477 7 13 7C13.2652 7 13.5196 7.1054 13.7071 7.2929L16 9.5858L16 13");
}
</style><path class="dvlmj1b0i"/>`,
		"fallback": "keyline-icons:square-eighth-note-sharp",
	});
}

export default Component;
