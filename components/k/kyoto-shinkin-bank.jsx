import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.im11lsbpx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.333 31.929H24a7.929 7.929 0 1 1 0-15.857h8.571a2.643 2.643 0 1 0 0-5.286H24c-7.298 0-13.214 5.916-13.214 13.214S16.702 37.214 24 37.214h15.417");
}

.jk_791kyh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 26.643a2.643 2.643 0 1 1 0-5.286h8.571a7.929 7.929 0 1 0 0-15.857H24C13.783 5.5 5.5 13.783 5.5 24S13.783 42.5 24 42.5h18.5l-9.25-15.857z");
}
</style><path class="jk_791kyh"/><path class="im11lsbpx"/>`,
		"fallback": "arcticons:kyoto-shinkin-bank",
	});
}

export default Component;
