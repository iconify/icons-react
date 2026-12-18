import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wgv39ubfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wgv39ubfy"/>`,
		"fallback": "nodo:sd-card",
	});
}

export default Component;
