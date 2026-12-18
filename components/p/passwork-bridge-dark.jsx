import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h9r6qybdi.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h9r6qybdi"/>`,
		"fallback": "selfhst:passwork-bridge-dark",
	});
}

export default Component;
