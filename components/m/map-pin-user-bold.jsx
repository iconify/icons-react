import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q0-e33j_q.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q0-e33j_q"/>`,
		"fallback": "pullo:map-pin-user-bold",
	});
}

export default Component;
