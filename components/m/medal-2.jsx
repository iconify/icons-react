import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i06m1jb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i06m1jb8j"/>`,
		"fallback": "qingicon:medal-2",
	});
}

export default Component;
