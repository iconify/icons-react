import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vo0ad6bpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vo0ad6bpx"/>`,
		"fallback": "nodo:bell-ring",
	});
}

export default Component;
