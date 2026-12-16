import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nphrf1bol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nphrf1bol"/>`,
		"fallback": "withicons:message-circle-x-gloss",
	});
}

export default Component;
