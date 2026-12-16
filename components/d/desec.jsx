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
		"content": `<style>.q7g80ibes {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 23.565c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5m0 0c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5m0 0c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5m0 0c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5m0 0c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5m0 0c0-1.38 1.455-2.5 3.25-2.5s3.25 1.12 3.25 2.5");
}

.s0qbxrbjh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.194 40.837a3.097 3.097 0 0 1-6.194 0V23.565m-19.5 0c0-10.77 8.73-19.5 19.5-19.5s19.5 8.73 19.5 19.5");
}
</style><path class="s0qbxrbjh"/><path class="q7g80ibes"/>`,
		"fallback": "arcticons:desec",
	});
}

export default Component;
