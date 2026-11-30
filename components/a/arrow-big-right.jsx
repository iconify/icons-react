import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j4up45b5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j4up45b5n"/>`,
		"fallback": "kineticons:arrow-big-right",
	});
}

export default Component;
