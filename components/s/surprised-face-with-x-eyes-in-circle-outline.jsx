import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m6lj31wem.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m6lj31wem"/>`,
		"fallback": "pinhead:surprised-face-with-x-eyes-in-circle-outline",
	});
}

export default Component;
