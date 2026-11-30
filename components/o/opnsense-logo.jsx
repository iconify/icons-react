import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s4o7-hbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s4o7-hbay"/>`,
		"fallback": "kineticons:opnsense-logo",
	});
}

export default Component;
