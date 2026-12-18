import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hrb_r7b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hrb_r7b2c"/>`,
		"fallback": "nodo:blood-vessel",
	});
}

export default Component;
