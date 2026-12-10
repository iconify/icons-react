import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt7-f9bfx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt7-f9bfx"/>`,
		"fallback": "pullo:route-light",
	});
}

export default Component;
