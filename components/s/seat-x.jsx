import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rs_n8nh_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rs_n8nh_x"/>`,
		"fallback": "nodo:seat-x",
	});
}

export default Component;
