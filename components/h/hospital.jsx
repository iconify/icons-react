import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q4ozrq93u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q4ozrq93u"/>`,
		"fallback": "qingicon:hospital",
	});
}

export default Component;
