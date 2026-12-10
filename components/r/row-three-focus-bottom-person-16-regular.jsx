import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.o2brjipce {
  fill: currentColor;
  d: path("M7.5 11c-.314.418-.5.937-.5 1.5a3.2 3.2 0 0 0 1.172 2.487l.016.013H5a2 2 0 1 1 0-4zm6 0a1.5 1.5 0 0 1 1.5 1.5c0 1.245-1 2.5-3.5 2.5S8 13.75 8 12.5A1.5 1.5 0 0 1 9.5 11zM9.269 6a3 3 0 0 0-.595 1H5a1 1 0 0 0 0 2h3.674c.132.373.333.712.592 1H5a2 2 0 1 1 0-4zM11.5 6a2 2 0 1 1 0 4a2 2 0 0 1 0-4M11 1a2 2 0 1 1 0 4H5a2 2 0 1 1 0-4zM5 2a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z");
}
</style><path class="o2brjipce"/>`,
		"fallback": "fluent:row-three-focus-bottom-person-16-regular",
	});
}

export default Component;
