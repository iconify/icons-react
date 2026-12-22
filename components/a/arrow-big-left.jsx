import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wbhb7pf5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wbhb7pf5o"/>`,
		"fallback": "matita:arrow-big-left",
	});
}

export default Component;
