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
		"content": `<style>.zy9pbmjil {
  fill: currentColor;
  d: path("m8 17.414l-5.293 5.293a.999.999 0 1 1-1.414-1.414L6.586 16l-2.293-2.293C3.578 12.992 3 12.039 3 11V6a3 3 0 0 1 3-3h5c1.039 0 1.992.578 2.707 1.293L16 6.586l5.293-5.293a.999.999 0 1 1 1.414 1.414ZM7 9a2 2 0 1 0 3.999.001A2 2 0 0 0 7 9m10.414 1.828l1.414-1.414l.879.879a2.414 2.414 0 0 1 0 3.414l-6 6a2.414 2.414 0 0 1-3.414 0l-.879-.879Z");
}
</style><path class="zy9pbmjil"/>`,
		"fallback": "coolicons:tag-off-fill",
	});
}

export default Component;
