import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wcl0yfb7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wcl0yfb7y"/>`,
		"fallback": "nodo:hdr",
	});
}

export default Component;
