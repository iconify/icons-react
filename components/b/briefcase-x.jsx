import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ax5l31pft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ax5l31pft"/>`,
		"fallback": "nodo:briefcase-x",
	});
}

export default Component;
