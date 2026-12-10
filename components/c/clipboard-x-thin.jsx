import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbp2ccbid.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qbp2ccbid"/>`,
		"fallback": "pullo:clipboard-x-thin",
	});
}

export default Component;
