import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nq0msyc1z.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nq0msyc1z"/>`,
		"fallback": "pullo:regex-light",
	});
}

export default Component;
