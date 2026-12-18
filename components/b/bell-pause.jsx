import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9l_3ib7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9l_3ib7d"/>`,
		"fallback": "nodo:bell-pause",
	});
}

export default Component;
