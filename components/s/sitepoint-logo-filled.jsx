import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fnhyn5bak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fnhyn5bak"/>`,
		"fallback": "kineticons:sitepoint-logo-filled",
	});
}

export default Component;
