import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dv5bknc-i.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dv5bknc-i"/>`,
		"fallback": "pullo:drumsticks-light",
	});
}

export default Component;
