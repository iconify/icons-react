import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hxu7-3o8e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hxu7-3o8e"/>`,
		"fallback": "selfhst:klique-dark",
	});
}

export default Component;
