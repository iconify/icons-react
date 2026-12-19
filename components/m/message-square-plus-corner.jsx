import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/frufs1g3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="frufs1g3n"/>`,
		"fallback": "qingicon:message-square-plus-corner",
	});
}

export default Component;
