import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ikqp19bhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ikqp19bhs"/>`,
		"fallback": "qingicon:circle-chevron-up-left-down-right",
	});
}

export default Component;
