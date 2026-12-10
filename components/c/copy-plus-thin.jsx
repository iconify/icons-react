import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dku67n19q.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dku67n19q"/>`,
		"fallback": "pullo:copy-plus-thin",
	});
}

export default Component;
