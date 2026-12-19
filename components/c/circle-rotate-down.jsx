import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wugiy7v5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wugiy7v5m"/>`,
		"fallback": "qingicon:circle-rotate-down",
	});
}

export default Component;
