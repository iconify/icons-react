import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvnpc6_0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hvnpc6_0y"/>`,
		"fallback": "fmicon:ticket-star-bold",
	});
}

export default Component;
