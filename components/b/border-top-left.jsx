import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nh7q_7bsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nh7q_7bsg"/>`,
		"fallback": "qingicon:border-top-left",
	});
}

export default Component;
