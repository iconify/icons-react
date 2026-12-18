import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sk1ldcc7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sk1ldcc7d"/>`,
		"fallback": "nodo:multi-cloud",
	});
}

export default Component;
