import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tvi66ybft.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tvi66ybft"/>`,
		"fallback": "pinhead:surprised-face-in-circle-outline",
	});
}

export default Component;
