import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mbuf-9hri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mbuf-9hri"/>`,
		"fallback": "qingicon:square-align-vert-bc",
	});
}

export default Component;
