import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w9g4i_r5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w9g4i_r5o"/>`,
		"fallback": "qingicon:mouse-dot-corner-right",
	});
}

export default Component;
