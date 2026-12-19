import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rcm3rrjhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rcm3rrjhn"/>`,
		"fallback": "qingicon:cloud-settings",
	});
}

export default Component;
