import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ec11apb8c.css';
import '../../css/l/l71s_rb5z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ec11apb8c"/><path class="l71s_rb5z"/>`,
		"fallback": "selfhst:komprise",
	});
}

export default Component;
