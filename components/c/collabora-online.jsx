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
		"content": `<style>.le5ei-bcz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m9.456 34.605l9.36-9.36a1.73 1.73 0 0 0 .003-2.446l-.003-.004l-9.36-9.36z");
}

.vymozwbci {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m9.456 34.605l8.54 8.45a1.48 1.48 0 0 0 2.11 0l18-18a1.49 1.49 0 0 0 .003-2.107l-.003-.003l-18-18A1.49 1.49 0 0 0 18 4.932l-.013.013l-8.5 8.5");
}
</style><path class="vymozwbci"/><path class="le5ei-bcz"/>`,
		"fallback": "arcticons:collabora-online",
	});
}

export default Component;
