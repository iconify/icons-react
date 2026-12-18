import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5o1-i1qd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5o1-i1qd"/>`,
		"fallback": "kubai-line:corner-down-left",
	});
}

export default Component;
