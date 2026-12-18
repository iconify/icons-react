import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qlen0kbsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qlen0kbsq"/>`,
		"fallback": "nodo:bike-helmet",
	});
}

export default Component;
