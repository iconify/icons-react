import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lr1-rmmuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lr1-rmmuy"/>`,
		"fallback": "qingicon:scan-short-line",
	});
}

export default Component;
