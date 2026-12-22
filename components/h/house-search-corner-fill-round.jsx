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
		"content": `<style>.hcq_4db7d {
  fill: currentColor;
  d: path("M11.859 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.48.42.876.928 1.164 1.497c.29.568.468 1.187.523 1.823a1 1 0 0 1-1.287 1.045a5.835 5.835 0 0 0-6.936 8.144a.998.998 0 0 1-.898 1.439m9.462-2.093l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="hcq_4db7d"/>`,
		"fallback": "coolicons:house-search-corner-fill-round",
	});
}

export default Component;
