import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rttpm5tdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rttpm5tdf"/>`,
		"fallback": "nodo:phone-check",
	});
}

export default Component;
