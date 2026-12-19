import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h1s41-bfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h1s41-bfv"/>`,
		"fallback": "qingicon:hourglass-high",
	});
}

export default Component;
