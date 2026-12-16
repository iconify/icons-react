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
		"content": `<style>.uzqqst1mp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.4723 11.5277C14.7794 13.8348 18.4523 14.0382 21 12C21 16.9706 16.9706 21 12 21C9.5147 21 7.2647 19.9927 5.636 18.364M3.4688 14.8744C3.1648 13.9718 3 13.0051 3 12C3 7.0294 7.0294 3 12 3C10.9021 4.3723 10.4546 6.0712 10.636 7.7072M22 2L2 22");
}
</style><path class="uzqqst1mp"/>`,
		"fallback": "keyline-icons:moon-off",
	});
}

export default Component;
