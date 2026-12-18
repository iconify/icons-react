import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rp3hc4x8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rp3hc4x8e"/>`,
		"fallback": "nodo:ladle",
	});
}

export default Component;
