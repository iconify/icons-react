import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wb57m1bqa.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wb57m1bqa"/>`,
		"fallback": "pullo:map-pin-x-light",
	});
}

export default Component;
