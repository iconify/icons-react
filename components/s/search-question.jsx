import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gyr3m6bpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gyr3m6bpp"/>`,
		"fallback": "nodo:search-question",
	});
}

export default Component;
