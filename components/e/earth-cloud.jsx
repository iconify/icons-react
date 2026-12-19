import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yf8oq7bym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yf8oq7bym"/>`,
		"fallback": "qingicon:earth-cloud",
	});
}

export default Component;
