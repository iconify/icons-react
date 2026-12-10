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
		"content": `<style>.cd0nbf49m {
  fill: currentColor;
  d: path("M20.5 18a.5.5 0 0 1 0 1h-17a.5.5 0 0 1 0-1zM8 4a.5.5 0 0 1 .463.31l4.5 11a.5.5 0 0 1-.926.38L10.527 12H5.473l-1.51 3.69a.5.5 0 0 1-.926-.38l4.5-11l.034-.067A.5.5 0 0 1 8 4m12.5 9a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zM5.88 11h4.24L8 5.82zM20.5 9a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1z");
}
</style><path class="cd0nbf49m"/>`,
		"fallback": "fluent:text-drop-cap-24-light",
	});
}

export default Component;
