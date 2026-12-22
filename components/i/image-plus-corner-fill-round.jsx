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
		"content": `<style>.zs428such {
  fill: currentColor;
  d: path("m13.895 15.204l-1.141-.87l-.047-.041l-2-2a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.747.665a2.97 2.97 0 0 0-1.37-.884a3.007 3.007 0 0 0-3.811 2.195a1 1 0 0 1-.749.749a3 3 0 0 0-.428.132m-2.737-7.983a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m.392 8.709l.28.214l.091.07a.024.024 0 0 0 .001.031a.93.93 0 0 1 .23.716a.03.03 0 0 0 .016.025a3 3 0 0 0-.081.263l.003.001a2.99 2.99 0 0 0 .922 3.003A1.002 1.002 0 0 1 12.347 22H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0l2 2q.12.12.257.223M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="zs428such"/>`,
		"fallback": "coolicons:image-plus-corner-fill-round",
	});
}

export default Component;
