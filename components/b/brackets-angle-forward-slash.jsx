import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ii95x537u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ii95x537u"/>`,
		"fallback": "qingicon:brackets-angle-forward-slash",
	});
}

export default Component;
