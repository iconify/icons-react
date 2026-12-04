import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d7l3vub1z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d7l3vub1z"/>`,
		"fallback": "selfhst:hostinger-dark",
	});
}

export default Component;
