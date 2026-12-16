import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wue9mrvuf.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wue9mrvuf"/>`,
		"fallback": "pinhead:vomiting-face-in-circle",
	});
}

export default Component;
