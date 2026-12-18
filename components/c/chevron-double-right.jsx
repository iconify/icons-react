import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8jsmk0ph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8jsmk0ph"/>`,
		"fallback": "nodo:chevron-double-right",
	});
}

export default Component;
