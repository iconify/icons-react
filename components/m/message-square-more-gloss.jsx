import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p5e04ib8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p5e04ib8d"/>`,
		"fallback": "withicons:message-square-more-gloss",
	});
}

export default Component;
