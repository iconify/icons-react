import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r-nk40bxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r-nk40bxu"/>`,
		"fallback": "nodo:geyser",
	});
}

export default Component;
