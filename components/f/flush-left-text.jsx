import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rczxry22r.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rczxry22r"/>`,
		"fallback": "pinhead:flush-left-text",
	});
}

export default Component;
