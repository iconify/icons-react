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
		"content": `<style>.gl-4rebvm {
  fill: currentColor;
  d: path("m10.512 16.685l1.32 1.98a1 1 0 0 1 .168.555V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.443.387.814.85 1.095 1.366a1 1 0 0 1-1.118 1.45a9.3 9.3 0 0 0-4.282-.06a9.3 9.3 0 0 0-3.865 1.846a3 3 0 0 0-1.094 1.893a3 3 0 0 0 .48 2.134Zm1.863-2.466A7.4 7.4 0 0 1 17 12.597a7.38 7.38 0 0 1 4.625 1.622a1 1 0 0 1-1.25 1.562a5.4 5.4 0 0 0-1.609-.888A5.4 5.4 0 0 0 17 14.597a5.4 5.4 0 0 0-3.375 1.184a1 1 0 0 1-1.25-1.562m1.918 3.074A3.82 3.82 0 0 1 17 16.172a3.82 3.82 0 0 1 2.707 1.121a.999.999 0 1 1-1.414 1.414A1.82 1.82 0 0 0 17 18.172a1.82 1.82 0 0 0-1.293.535a1.002 1.002 0 0 1-1.414-1.414M17 20h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2");
}
</style><path class="gl-4rebvm"/>`,
		"fallback": "coolicons:house-wifi-corner-fill-round",
	});
}

export default Component;
