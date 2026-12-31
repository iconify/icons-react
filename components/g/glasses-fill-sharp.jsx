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
		"content": `<style>.lom7xxgun {
  fill: currentColor;
  d: path("m2.132 13.851l1.889-9.055A1 1 0 0 1 5 4h3a1 1 0 0 1 0 2H5.813l-.933 4.47A5.004 5.004 0 0 1 11.901 14h.198a5.007 5.007 0 0 1 7.021-3.53L18.187 6H16a1 1 0 0 1 0-2h3a1 1 0 0 1 .979.796l1.889 9.055a5 5 0 0 1-6.403 5.907A5 5 0 0 1 12.099 16h-.198a5.002 5.002 0 1 1-9.769-2.149");
}
</style><path class="lom7xxgun"/>`,
		"fallback": "coolicons:glasses-fill-sharp",
	});
}

export default Component;
