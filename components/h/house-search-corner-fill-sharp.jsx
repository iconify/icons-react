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
		"content": `<style>.ph1espb2o {
  fill: currentColor;
  d: path("m12.659 2.247l8 7a1.003 1.003 0 0 1-.272 1.675l-2.927 1.229a1 1 0 0 1-.252.069a5.76 5.76 0 0 0-2.544.992a5.83 5.83 0 0 0-1.906 7.349A1 1 0 0 1 11.859 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0m8.662 17.66l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="ph1espb2o"/>`,
		"fallback": "coolicons:house-search-corner-fill-sharp",
	});
}

export default Component;
