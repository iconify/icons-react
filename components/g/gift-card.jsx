import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aqo779bzy.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aqo779bzy"/>`,
		"fallback": "pullo:gift-card",
	});
}

export default Component;
