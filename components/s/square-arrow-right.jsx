import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ffk63zb8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ffk63zb8s"/>`,
		"fallback": "qingicon:square-arrow-right",
	});
}

export default Component;
