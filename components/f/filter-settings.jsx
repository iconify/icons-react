import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qtg_sz5ff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qtg_sz5ff"/>`,
		"fallback": "nodo:filter-settings",
	});
}

export default Component;
