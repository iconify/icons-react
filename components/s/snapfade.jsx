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
		"content": `<style>.y7imcxbak {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.72 16.748h14.559v14.559H16.72zm-5.576-5.71h5.576V5.461H9.567a4 4 0 0 0-4 4v7.154h5.577zm25.713 0v5.577h5.576V9.462a4 4 0 0 0-4-4H31.28v5.576zm0 25.847H31.28v5.576h7.153a4 4 0 0 0 4-4v-7.153h-5.577zm-25.713 0v-5.577H5.567v7.153a4 4 0 0 0 4 4h7.153v-5.576z");
}
</style><path class="y7imcxbak"/>`,
		"fallback": "arcticons:snapfade",
	});
}

export default Component;
