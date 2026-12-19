import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qa33i63ps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qa33i63ps"/>`,
		"fallback": "qingicon:moon-full",
	});
}

export default Component;
