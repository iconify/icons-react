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
		"content": `<style>.abc9sejzi {
  fill: currentColor;
  d: path("m8 17.414l-5.293 5.293a.999.999 0 1 1-1.414-1.414L6.586 16l-2.293-2.293C3.335 12.748 3 11.317 3 10V8a5 5 0 0 1 5-5h2c1.317 0 2.748.335 3.707 1.293L16 6.586l5.293-5.293a.999.999 0 1 1 1.414 1.414ZM7 9a2 2 0 1 0 3.999.001A2 2 0 0 0 7 9m10.905 1.338l.751-.751a5.25 5.25 0 0 1-.949 6.12l-2 2a5.25 5.25 0 0 1-6.12.949Z");
}
</style><path class="abc9sejzi"/>`,
		"fallback": "coolicons:tag-off-fill-round",
	});
}

export default Component;
