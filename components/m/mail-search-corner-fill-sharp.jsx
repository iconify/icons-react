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
		"content": `<style>.rdl8mys1p {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414Zm11.323 8a7 7 0 0 1 1.182-.505L22 5.414v6.445a1 1 0 0 1-1.439.898a5.8 5.8 0 0 0-3.078-.568a5.8 5.8 0 0 0-2.928 1.103a5.7 5.7 0 0 0-1.938 2.457a5.73 5.73 0 0 0-.389 3.104a.998.998 0 0 1-.989 1.147H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12Zm6.584 7.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="rdl8mys1p"/>`,
		"fallback": "coolicons:mail-search-corner-fill-sharp",
	});
}

export default Component;
