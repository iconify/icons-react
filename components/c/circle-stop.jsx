import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e8xhztb5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e8xhztb5r"/>`,
		"fallback": "qingicon:circle-stop",
	});
}

export default Component;
