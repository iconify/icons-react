import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ty5u2eb3g.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ty5u2eb3g"/>`,
		"fallback": "pinhead:dogeared-paper-outline",
	});
}

export default Component;
