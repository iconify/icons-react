import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uoi7w6vhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uoi7w6vhp"/>`,
		"fallback": "nodo:download-pause",
	});
}

export default Component;
