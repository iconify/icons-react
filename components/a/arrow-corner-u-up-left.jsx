import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3i9crb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3i9crb0v"/>`,
		"fallback": "qingicon:arrow-corner-u-up-left",
	});
}

export default Component;
