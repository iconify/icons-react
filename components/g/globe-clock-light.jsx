import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wngvvab7v.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wngvvab7v"/>`,
		"fallback": "pullo:globe-clock-light",
	});
}

export default Component;
