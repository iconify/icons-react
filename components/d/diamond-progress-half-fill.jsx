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
		"content": `<style>.pd662zzgf {
  fill: currentColor;
  d: path("M13.707 21.707a2.414 2.414 0 0 1-3.414 0l-8-8a2.414 2.414 0 0 1 0-3.414l8-8a2.414 2.414 0 0 1 3.414 0l8 8a2.414 2.414 0 0 1 0 3.414Zm6.586-9.414a.414.414 0 0 0 0-.586l-8-8a.414.414 0 0 0-.586 0l-8 8a.414.414 0 0 0 0 .586l8 8a.414.414 0 0 0 .586 0Zm-7.586-6l5 5a1 1 0 0 1 0 1.414l-5 5A1 1 0 0 1 11 17V7a1.002 1.002 0 0 1 1.707-.707");
}
</style><path class="pd662zzgf"/>`,
		"fallback": "coolicons:diamond-progress-half-fill",
	});
}

export default Component;
