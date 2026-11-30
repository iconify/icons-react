import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gtdwu5lnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gtdwu5lnb"/>`,
		"fallback": "kineticons:webflow-logo",
	});
}

export default Component;
