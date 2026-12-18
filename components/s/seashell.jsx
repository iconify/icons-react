import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u01a69b9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u01a69b9e"/>`,
		"fallback": "nodo:seashell",
	});
}

export default Component;
