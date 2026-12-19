import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dq37elbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dq37elbht"/>`,
		"fallback": "qingicon:sort-arrow-down-0-9",
	});
}

export default Component;
