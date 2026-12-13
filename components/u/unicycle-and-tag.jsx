import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afw2i__ol.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afw2i__ol"/>`,
		"fallback": "pinhead:unicycle-and-tag",
	});
}

export default Component;
