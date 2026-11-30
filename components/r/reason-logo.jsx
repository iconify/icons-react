import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oazju8q0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oazju8q0r"/>`,
		"fallback": "kineticons:reason-logo",
	});
}

export default Component;
