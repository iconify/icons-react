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
		"content": `<style>.q3lzus3dr {
  fill: currentColor;
  d: path("M20.618 7H3.382l.724-1.447C4.649 4.469 5.658 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552ZM3 9h18v2.465a1 1 0 0 1-1.293.956a5.73 5.73 0 0 0-3.117-.083c-1.03.25-1.97.782-2.715 1.534a5.74 5.74 0 0 0-1.536 2.716a5.74 5.74 0 0 0 .082 3.12A1 1 0 0 1 11.465 21H6a3 3 0 0 1-3-3Zm18.321 10.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="q3lzus3dr"/>`,
		"fallback": "coolicons:package-search-corner-fill",
	});
}

export default Component;
