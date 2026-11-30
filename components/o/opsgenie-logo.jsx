import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yny76q3so.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yny76q3so"/>`,
		"fallback": "kineticons:opsgenie-logo",
	});
}

export default Component;
