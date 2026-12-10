import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sw56-eb3a.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sw56-eb3a"/>`,
		"fallback": "pullo:volcano-fill",
	});
}

export default Component;
