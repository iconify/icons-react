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
		"content": `<style>.f86nmj-2a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.745 34.422c-5.663-5.663-5.663-14.845 0-20.508m20.216 20.508c5.663-5.663 5.663-14.845 0-20.508m0 0l5.244-4.95m-5.244 25.458l5.244 4.95M8.795 8.964l4.95 4.95m-4.95 25.458l4.95-4.95m16.752-10.255a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0m-11-19.5h9l-4.5 6zm0 32.667h9l-4.5 6z");
}

.krcupwb_a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.795 39.372C.398 30.975.398 17.36 8.795 8.963m30.41 30.409c8.397-8.398 8.397-22.011 0-30.409");
}
</style><path class="krcupwb_a"/><path class="f86nmj-2a"/>`,
		"fallback": "arcticons:zoraxy",
	});
}

export default Component;
