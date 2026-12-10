import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/awynv3b7x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="awynv3b7x"/>`,
		"fallback": "pullo:volcano",
	});
}

export default Component;
