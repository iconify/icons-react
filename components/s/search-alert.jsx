import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qp86ncbed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qp86ncbed"/>`,
		"fallback": "nodo:search-alert",
	});
}

export default Component;
