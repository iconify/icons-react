import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kct8r2vcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kct8r2vcl"/>`,
		"fallback": "nodo:badge-alert",
	});
}

export default Component;
