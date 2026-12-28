import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i9x0fcifb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i9x0fcifb"/>`,
		"fallback": "selfhst:printbench-dark",
	});
}

export default Component;
