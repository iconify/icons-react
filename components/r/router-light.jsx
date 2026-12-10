import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5k0x6b4h.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5k0x6b4h"/>`,
		"fallback": "pullo:router-light",
	});
}

export default Component;
