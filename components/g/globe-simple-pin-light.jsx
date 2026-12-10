import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ia106eizl.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ia106eizl"/>`,
		"fallback": "pullo:globe-simple-pin-light",
	});
}

export default Component;
