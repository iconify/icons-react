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
		"content": `<style>.zk67g7b4o {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 10.5L19 2L5 2L5 22L9 22M9.5 6L14.5 6M12 17L19 17L19 22L12 22L12 17ZM13.5 17L13.5 15C13.5 13.8954 14.3954 13 15.5 13C16.6046 13 17.5 13.8954 17.5 15L17.5 17");
}
</style><path class="zk67g7b4o"/>`,
		"fallback": "keyline-icons:smartphone-lock-sharp",
	});
}

export default Component;
