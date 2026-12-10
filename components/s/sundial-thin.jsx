import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uxmaj4edm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uxmaj4edm"/>`,
		"fallback": "pullo:sundial-thin",
	});
}

export default Component;
