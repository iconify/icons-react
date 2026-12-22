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
		"content": `<style>.stv_1sb4n {
  fill: currentColor;
  d: path("M4 3h16a1 1 0 0 1 1 1v7.465a1 1 0 0 1-1.293.956a5.73 5.73 0 0 0-3.117-.083c-1.03.25-1.97.782-2.715 1.534a5.74 5.74 0 0 0-1.536 2.716a5.74 5.74 0 0 0 .082 3.12A1 1 0 0 1 11.465 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m17.321 16.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="stv_1sb4n"/>`,
		"fallback": "coolicons:note-search-corner-fill-sharp",
	});
}

export default Component;
