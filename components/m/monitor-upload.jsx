import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mdl-llugf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mdl-llugf"/>`,
		"fallback": "nodo:monitor-upload",
	});
}

export default Component;
