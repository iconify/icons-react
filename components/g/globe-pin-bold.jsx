import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fud34vbpp.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fud34vbpp"/>`,
		"fallback": "pullo:globe-pin-bold",
	});
}

export default Component;
