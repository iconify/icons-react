import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ica-h3bfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ica-h3bfw"/>`,
		"fallback": "nodo:bell-dollar",
	});
}

export default Component;
